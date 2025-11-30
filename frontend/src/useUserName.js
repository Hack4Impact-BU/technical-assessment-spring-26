import { useState } from 'react';

export function useUserName() {
    const [userName, setUserName] = useState(() => {
    return localStorage.getItem('ideaconUserName') || '';
    });

    function ensureUserName() {
        let name = userName;
        if (!name) {
            name = window.prompt('Enter your name to participate:') || '';
            if (name.trim()) {
                localStorage.setItem('ideaconUserName', name.trim());
                setUserName(name.trim());
        }
    }
        return name.trim();
    }

    return { userName, ensureUserName };
}
