/** A `virtual:pwa-register/react` modul tesztbeli helyettesítője. */
export function useRegisterSW() {
    return {
        needRefresh: [false, () => { }],
        offlineReady: [false, () => { }],
        updateServiceWorker: async () => { },
    };
}
