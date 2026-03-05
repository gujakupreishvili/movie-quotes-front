import { STORAGE_KEYS } from '@/config/storageKeys';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

let echo: InstanceType<typeof Echo>;

if (typeof window !== 'undefined') {
    window.Pusher = Pusher;
    
    echo = new Echo({
        broadcaster: 'pusher',
        key: process.env.NEXT_PUBLIC_PUSHER_KEY,
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
        forceTLS: true,
        authEndpoint: `${process.env.NEXT_PUBLIC_API_URL}/api/broadcasting/auth`,
        auth: {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(STORAGE_KEYS.TOKEN)}`,
            },
        },
    });
}

export default echo!;