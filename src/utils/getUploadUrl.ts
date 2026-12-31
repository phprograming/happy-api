const baseUrl = process.env.APP_URL || 'http://localhost:3333';

export default function getUploadUrl(fileName: string): string {
    return `${baseUrl}/uploads/${fileName}`;
}
