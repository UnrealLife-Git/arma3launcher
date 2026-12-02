import { ipcRenderer, contextBridge } from 'electron'

type Listener = Parameters<typeof ipcRenderer.on>[1]
const listeners = new Map<string, Map<Listener, Listener[]>>()

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    const channelListeners = listeners.get(channel) || new Map<Listener, Listener[]>()
    const wrappers = channelListeners.get(listener) || []
    const wrapper: Listener = (event, ...values) => listener(event, ...values)
    wrappers.push(wrapper)
    channelListeners.set(listener, wrappers)
    listeners.set(channel, channelListeners)
    return ipcRenderer.on(channel, wrapper)
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, listener] = args
    const channelListeners = listeners.get(channel)
    const wrappers = channelListeners?.get(listener)
    const wrapper = wrappers?.pop()
    if (wrappers?.length === 0) channelListeners?.delete(listener)
    if (channelListeners?.size === 0) listeners.delete(channel)
    return ipcRenderer.off(channel, wrapper || listener)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },

  // You can expose other APTs you need here.
  // ...
})
