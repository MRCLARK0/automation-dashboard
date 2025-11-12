import { google } from 'googleapis';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = 'http://localhost:5173/oauth2callback';
const DISCOVERY_DOC = 'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest';
const SCOPES = ['https://www.googleapis.com/auth/drive.metadata.readonly'];

let oauth2Client;

export function initialize() {
    console.log(import.meta.env.VITE_GOOGLE_CLIENT_ID);

    oauth2Client = new google.auth.OAuth2(
        CLIENT_ID,
        CLIENT_SECRET,
        REDIRECT_URI
    );

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES
    });
    document.getElementById('authorize_button').onclick = () => {
        window.location.href = authUrl;
    };
}

export async function handleAuthCallback(code) {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    document.getElementById('signout_button').style.visibility = 'visible';
    document.getElementById('authorize_button').innerText = 'Refresh';
    await listFiles();
}

export function handleSignoutClick() {
    oauth2Client.revokeCredentials();
    oauth2Client.setCredentials(null);
    document.getElementById('content').innerText = '';
    document.getElementById('authorize_button').innerText = 'Authorize';
    document.getElementById('signout_button').style.visibility = 'hidden';
}

export async function listFiles() {
    const drive = google.drive({ version: 'v3', auth: oauth2Client });

    try {
        const response = await drive.files.list({
            pageSize: 10,
            fields: 'files(id, name)',
        });

        const files = response.data.files;
        if (!files || files.length === 0) {
            document.getElementById('content').innerText = 'No files found.';
            return;
        }

        const output = files.reduce(
            (str, file) => `${str}${file.name} (${file.id})\n`, 'Files:\n'
        );
        document.getElementById('content').innerText = output;
    } catch (err) {
        document.getElementById('content').innerText = err.message;
    }
}