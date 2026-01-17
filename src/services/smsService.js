/**
 * Service to handle SMS notifications.
 * 
 * NOTE: Client-side SMS sending using API keys directly is insecure as keys would be exposed.
 * It is recommended to call a backend endpoint (Supabase Edge Function) which then calls the SMS provider.
 */

export const sendWelcomeSMS = async (phoneNumber, name) => {
    try {
        const message = `Welcome to Agri Dhara, ${name}! You have successfully signed up.`;

        // --- SIMULATION ---
        console.group('📱 SMS NOTIFICATION SENT');
        console.log(`To: ${phoneNumber}`);
        console.log(`Message: "${message}"`);
        console.groupEnd();

        // --- REAL IMPLEMENTATION EXAMPLE (Generic) ---
        /*
        const response = await fetch('https://your-backend-api.com/send-sms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ to: phoneNumber, text: message })
        });
        if (!response.ok) throw new Error('SMS failed');
        */

        return true;
    } catch (error) {
        console.error('Failed to send SMS:', error);
        return false;
    }
}
