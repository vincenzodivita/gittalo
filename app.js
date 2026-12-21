
export default class Gittalo {
    constructor(token) {
        if (!token || typeof token !== "string") {
            throw new Error("È necessario fornire un token GitHub valido.");
        }

        this.token = token.trim();
        this.baseUrl = "https://api.github.com";
    }

    async getUser() {
        const response = await fetch(`${this.baseUrl}/user`, {
            method: "GET",
            headers: {
                "Accept": "application/vnd.github+json",
                "Authorization": `Bearer ${this.token}`,
                "X-GitHub-Api-Version": "2022-11-28"
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || `Errore GitHub: ${response.status}`
            );
        }

        return data;
    }
}
