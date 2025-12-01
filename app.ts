// Tipos
interface Participant {
    id: string;
    name: string;
    wishlist: string[];
}

interface AppData {
    participants: Participant[];
}

// Declaraciones de Firebase
declare const firebase: any;

// Lista de participantes de la familia (puedes modificar estos nombres)
const FAMILY_MEMBERS = [
    "Ely",
    "TIti",
    "Cristian",
    "Lore",
    "Liss",
    "Nico",
];

// Clase para manejar la aplicación
class SecretSantaApp {
    private database: any;
    private currentUser: string | null = null;
    private data: AppData = { participants: [] };

    constructor() {
        this.initFirebase();
    }

    private initFirebase(): void {
        // Esperar a que Firebase se cargue
        if (typeof firebase === 'undefined') {
            setTimeout(() => this.initFirebase(), 100);
            return;
        }

        // Firebase ya está configurado en index.html
        this.database = firebase.database();
        this.init();
    }

    private init(): void {
        this.loadCurrentUser();
        this.renderUserSelection();
        this.setupEventListeners();
        this.listenToDataChanges();

        if (this.currentUser) {
            this.showMainPanel();
        }
    }

    private loadCurrentUser(): void {
        const stored = localStorage.getItem("currentUser");
        if (stored) {
            this.currentUser = stored;
        }
    }

    private saveCurrentUser(): void {
        if (this.currentUser) {
            localStorage.setItem("currentUser", this.currentUser);
        } else {
            localStorage.removeItem("currentUser");
        }
    }

    private listenToDataChanges(): void {
        this.database.ref('participants').on('value', (snapshot: any) => {
            const data = snapshot.val();

            if (!data) {
                // Inicializar datos si no existen
                this.initializeParticipants();
            } else {
                // Convertir objeto a array
                this.data.participants = Object.keys(data).map(key => ({
                    id: key,
                    name: data[key].name,
                    wishlist: data[key].wishlist || []
                }));

                // Re-renderizar si estamos en el panel principal
                if (this.currentUser) {
                    this.renderMainPanel();
                }
            }
        });
    }

    private initializeParticipants(): void {
        const participants: any = {};
        FAMILY_MEMBERS.forEach(name => {
            const id = this.generateId(name);
            participants[id] = {
                name: name,
                wishlist: []
            };
        });

        this.database.ref('participants').set(participants);
    }

    private generateId(name: string): string {
        return name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
    }

    private renderUserSelection(): void {
        const container = document.getElementById("userButtons");
        if (!container) return;

        container.innerHTML = "";

        const emojis = ["🎅", "🎄", "⛄", "🦌", "🎁", "🔔"];

        FAMILY_MEMBERS.forEach((name, index) => {
            const button = document.createElement("button");
            button.className = "user-btn px-4 sm:px-8 py-5 sm:py-6 text-white rounded-2xl font-bold text-lg sm:text-xl shadow-2xl";

            const emoji = emojis[index % emojis.length];
            button.innerHTML = `
                <div class="flex flex-col items-center gap-1 sm:gap-2">
                    <span class="text-3xl sm:text-4xl">${emoji}</span>
                    <span class="text-base sm:text-xl">${name}</span>
                </div>
            `;

            button.onclick = () => this.selectUser(this.generateId(name));
            container.appendChild(button);
        });
    }

    private selectUser(userId: string): void {
        this.currentUser = userId;
        this.saveCurrentUser();
        this.showMainPanel();
    }

    private showMainPanel(): void {
        const userSelection = document.getElementById("userSelection");
        const mainPanel = document.getElementById("mainPanel");

        if (userSelection) userSelection.classList.add("hidden");
        if (mainPanel) mainPanel.classList.remove("hidden");

        this.renderMainPanel();
    }

    private hideMainPanel(): void {
        const userSelection = document.getElementById("userSelection");
        const mainPanel = document.getElementById("mainPanel");

        if (userSelection) userSelection.classList.remove("hidden");
        if (mainPanel) mainPanel.classList.add("hidden");
    }

    private getCurrentParticipant(): Participant | undefined {
        return this.data.participants.find(p => p.id === this.currentUser);
    }

    private renderMainPanel(): void {
        const currentParticipant = this.getCurrentParticipant();
        if (!currentParticipant) return;

        // Mostrar nombre del usuario
        const nameElement = document.getElementById("currentUserName");
        if (nameElement) {
            nameElement.textContent = currentParticipant.name;
        }

        // Renderizar mi lista
        this.renderMyWishlist(currentParticipant);

        // Renderizar listas de otros
        this.renderOtherWishlists(currentParticipant);
    }

    private renderMyWishlist(participant: Participant): void {
        const container = document.getElementById("myWishlist");
        if (!container) return;

        container.innerHTML = "";

        if (participant.wishlist.length === 0) {
            container.innerHTML = `
                <p class="text-gray-400 italic text-center py-4">
                    Aún no has agregado nada a tu lista...
                </p>
            `;
            return;
        }

        participant.wishlist.forEach((wish, index) => {
            const wishItem = document.createElement("div");
            wishItem.className = "wish-item flex items-center justify-between px-5 py-4 rounded-xl shadow-sm hover:shadow-md transition";
            wishItem.innerHTML = `
                <span class="text-gray-800 font-medium">🎁 ${this.escapeHtml(wish)}</span>
                <button
                    class="text-red-600 hover:text-red-800 transition text-sm font-bold px-3 py-1 rounded-lg hover:bg-red-50"
                    data-index="${index}"
                >
                    ✖ Eliminar
                </button>
            `;

            const deleteBtn = wishItem.querySelector("button");
            if (deleteBtn) {
                deleteBtn.onclick = () => this.removeWish(index);
            }

            container.appendChild(wishItem);
        });
    }

    private renderOtherWishlists(currentParticipant: Participant): void {
        const container = document.getElementById("otherWishlists");
        if (!container) return;

        container.innerHTML = "";

        const otherParticipants = this.data.participants.filter(
            p => p.id !== currentParticipant.id
        );

        otherParticipants.forEach(participant => {
            const section = document.createElement("div");
            section.className = "border-l-4 border-green-600 pl-6 pb-6 mb-4";

            const header = document.createElement("h3");
            header.className = "text-2xl font-bold text-gray-800 mb-4";
            header.innerHTML = `🎄 ${participant.name}`;

            const list = document.createElement("ul");
            list.className = "space-y-3";

            if (participant.wishlist.length === 0) {
                const emptyItem = document.createElement("li");
                emptyItem.className = "text-gray-400 italic text-center py-4 bg-gray-50 rounded-lg";
                emptyItem.textContent = "❄️ Sin deseos aún...";
                list.appendChild(emptyItem);
            } else {
                participant.wishlist.forEach(wish => {
                    const item = document.createElement("li");
                    item.className = "text-gray-700 flex items-start bg-green-50 px-4 py-3 rounded-lg hover:bg-green-100 transition";
                    item.innerHTML = `
                        <span class="mr-3 text-xl">🎁</span>
                        <span class="font-medium">${this.escapeHtml(wish)}</span>
                    `;
                    list.appendChild(item);
                });
            }

            section.appendChild(header);
            section.appendChild(list);
            container.appendChild(section);
        });
    }

    private setupEventListeners(): void {
        // Botón de agregar deseo
        const addBtn = document.getElementById("addWishBtn");
        const input = document.getElementById("newWishInput") as HTMLInputElement;

        if (addBtn && input) {
            addBtn.onclick = () => this.addWish();
            input.onkeypress = (e) => {
                if (e.key === "Enter") {
                    this.addWish();
                }
            };
        }

        // Botón de logout
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.onclick = () => this.logout();
        }
    }

    private addWish(): void {
        const input = document.getElementById("newWishInput") as HTMLInputElement;
        if (!input) return;

        const wish = input.value.trim();
        if (!wish) return;

        const currentParticipant = this.getCurrentParticipant();
        if (!currentParticipant) return;

        // Agregar a Firebase
        const newWishlist = [...currentParticipant.wishlist, wish];
        this.database.ref(`participants/${currentParticipant.id}/wishlist`).set(newWishlist);

        input.value = "";
    }

    private removeWish(index: number): void {
        const currentParticipant = this.getCurrentParticipant();
        if (!currentParticipant) return;

        // Eliminar de Firebase
        const newWishlist = currentParticipant.wishlist.filter((_, i) => i !== index);
        this.database.ref(`participants/${currentParticipant.id}/wishlist`).set(newWishlist);
    }

    private logout(): void {
        this.currentUser = null;
        this.saveCurrentUser();
        this.hideMainPanel();
    }

    private escapeHtml(text: string): string {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    new SecretSantaApp();
});
