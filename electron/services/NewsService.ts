import fs from "fs-extra";
import path from "node:path";

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  author: string;
  type: 'update' | 'event' | 'info' | 'warning' | 'maintenance';
  priority: 'low' | 'medium' | 'high' | 'critical';
  publishedAt: number;
  expiresAt?: number;
  tags: string[];
  imageUrl?: string;
  actionButton?: {
    text: string;
    url: string;
  };
}

export interface NewsManifest {
  version: string;
  lastUpdated: number;
  items: NewsItem[];
}

export interface NewsResult {
  items: NewsItem[];
  cached: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeNewsItem(value: unknown): NewsItem {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.title !== 'string' ||
      typeof value.content !== 'string' || typeof value.author !== 'string') {
    throw new Error("Format d'actualité invalide");
  }
  const type = value.type;
  const priority = value.priority;
  const tags = value.tags ?? [];
  const publishedAt = value.publishedAt ?? value.timestamp ?? Date.now();
  if (!Array.isArray(tags) || !tags.every(tag => typeof tag === 'string') ||
      typeof publishedAt !== 'number' || !Number.isFinite(publishedAt)) {
    throw new Error("Format d'actualité invalide");
  }
  const item: NewsItem = {
    id: value.id,
    title: value.title,
    content: value.content,
    author: value.author,
    type: type === 'update' || type === 'event' || type === 'warning' || type === 'maintenance' ? type : 'info',
    priority: priority === 'critical' || priority === 'high' || priority === 'low' ? priority : 'medium',
    publishedAt,
    tags
  };
  if (typeof value.expiresAt === 'number') item.expiresAt = value.expiresAt;
  if (typeof value.imageUrl === 'string') item.imageUrl = value.imageUrl;
  if (isRecord(value.actionButton) && typeof value.actionButton.text === 'string' && typeof value.actionButton.url === 'string') {
    item.actionButton = { text: value.actionButton.text, url: value.actionButton.url };
  }
  return item;
}

export class NewsService {
  private newsUrl: string;
  private localNewsPath: string;

  constructor(newsUrl: string, localPath: string) {
    this.newsUrl = newsUrl;
    this.localNewsPath = path.join(localPath, "news.json");
  }

  /**
 * Récupérer les actualités depuis le serveur
 */
  async fetchNews(): Promise<NewsManifest | null> {
    // Si pas d'URL configurée, retourner null
    if (!this.newsUrl || this.newsUrl.trim() === '') {
      return null;
    }

    try {
      const response = await fetch(this.newsUrl, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        console.error(`Erreur HTTP ${response.status} lors du chargement des actualités`);
        return null;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.log('URL news ne retourne pas du JSON, actualités désactivées');
        return null;
      }

      const newsData: unknown = await response.json();

      // Gérer le cas où l'API retourne un tableau ou un objet
      let items: unknown[];
      if (Array.isArray(newsData)) {
        items = newsData;
      } else if (isRecord(newsData) && Array.isArray(newsData.items)) {
        items = newsData.items;
      } else {
        console.error('Format de données news non reconnu');
        return null;
      }

      // Normaliser les items (timestamp -> publishedAt si nécessaire)
      const normalizedItems = items.map(normalizeNewsItem);

      // Filtrer les actualités expirées
      const now = Date.now();
      const validItems = normalizedItems.filter((item: NewsItem) =>
        !item.expiresAt || item.expiresAt > now
      );

      return {
        version: isRecord(newsData) && typeof newsData.version === 'string' ? newsData.version : '1.0.0',
        lastUpdated: isRecord(newsData) && typeof newsData.lastUpdated === 'number' ? newsData.lastUpdated : Date.now(),
        items: validItems
      };
    } catch (error) {
      console.error("Erreur fetch news:", error);
      return null;
    }
  }

  /**
   * Sauvegarder les actualités localement
   */
  async saveLocalNews(newsManifest: NewsManifest): Promise<void> {
    await fs.ensureDir(path.dirname(this.localNewsPath));
    await fs.writeJson(this.localNewsPath, newsManifest, { spaces: 2 });
  }

  /**
   * Lire les actualités locales
   */
  async getLocalNews(): Promise<NewsManifest | null> {
    try {
      if (await fs.pathExists(this.localNewsPath)) {
        return await fs.readJson(this.localNewsPath);
      }
    } catch (error) {
      console.error("Erreur lecture news locales:", error);
    }
    return null;
  }

  /**
   * Obtenir les actualités avec fallback local
   */
  async getNews(): Promise<NewsResult> {
    // Essayer de récupérer depuis le serveur
    const serverNews = await this.fetchNews();
    if (serverNews) {
      try {
        await this.saveLocalNews(serverNews);
      } catch (error) {
        console.error("Erreur sauvegarde des actualités locales:", error);
      }
      return { items: this.sortNewsByPriority(serverNews.items), cached: false };
    }

    // Fallback vers les actualités locales
    const localNews = await this.getLocalNews();
    if (localNews) {
      console.warn("Actualités serveur indisponibles, utilisation du cache local");
      return { items: this.sortNewsByPriority(localNews.items.filter(item => !item.expiresAt || item.expiresAt > Date.now())), cached: true };
    }

    throw new Error("Impossible de charger les actualités et aucun cache local n'est disponible");
  }

  /**
   * Trier les actualités par priorité et date
   */
  private sortNewsByPriority(items: NewsItem[]): NewsItem[] {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };

    return items.sort((a, b) => {
      // D'abord par priorité
      const priorityDiff = (priorityOrder[b.priority] || 1) - (priorityOrder[a.priority] || 1);
      if (priorityDiff !== 0) return priorityDiff;

      // Puis par date (plus récent en premier)
      return b.publishedAt - a.publishedAt;
    });
  }

  /**
   * Obtenir les actualités critiques (maintenance, urgence)
   */
  async getCriticalNews(): Promise<NewsItem[]> {
    const allNews = await this.getNews();
    return allNews.items.filter(item => item.priority === 'critical');
  }
}
