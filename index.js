const COOLDOWN_SECONDS = 180; // 3 minutos
const VISUAL_DELAY_MS = 1800; // Atraso visual antes de concluir (1.8s)
const STORAGE_KEY = "canoasreporta_cooldown_end";

class CanoasReportaForm {
    constructor() {
        this.form = document.getElementById("report-form");
        this.submitBtn = document.getElementById("botao");
        this.feedbackMsg = document.getElementById("feedback-msg");
        this.thankYouView = document.getElementById("thank-you-view");
        this.cooldownInfo = document.getElementById("cooldown-info");
        this.newReportBtn = document.getElementById("btn-novo-envio");
        this.subtitle = document.getElementById("sub");

        this.cooldownInterval = null;
        this.isSubmitting = false;
    }

    init() {
        if (!this.form || !this.submitBtn || !this.thankYouView) return;

        this.form.addEventListener("submit", (e) => this.handleSubmit(e));

        if (this.newReportBtn) {
            this.newReportBtn.addEventListener("click", () => this.resetToForm());
        }

        this.checkExistingCooldown();
    }

    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    formatTime(totalSeconds) {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        if (mins > 0) {
            return `${mins}m ${String(secs).padStart(2, "0")}s`;
        }
        return `${secs}s`;
    }

    getRemainingSeconds() {
        const cooldownEnd = Number(localStorage.getItem(STORAGE_KEY) || 0);
        const diff = Math.ceil((cooldownEnd - Date.now()) / 1000);
        return diff > 0 ? diff : 0;
    }

    setCooldown(seconds) {
        const endTimestamp = Date.now() + seconds * 1000;
        localStorage.setItem(STORAGE_KEY, String(endTimestamp));
    }

    checkExistingCooldown() {
        const remaining = this.getRemainingSeconds();
        if (remaining > 0) {
            this.startFormCooldownLock(remaining);
        }
    }

    startFormCooldownLock(initialSeconds) {
        this.submitBtn.disabled = true;
        this.submitBtn.innerText = "Aguarde para enviar";
        this.updateFormCooldownUI(initialSeconds);

        clearInterval(this.cooldownInterval);
        this.cooldownInterval = setInterval(() => {
            const remaining = this.getRemainingSeconds();
            if (remaining <= 0) {
                clearInterval(this.cooldownInterval);
                this.submitBtn.disabled = false;
                this.submitBtn.innerText = "Reportar";
                if (this.feedbackMsg) {
                    this.feedbackMsg.innerText = "";
                    this.feedbackMsg.className = "feedback-msg";
                }
            } else {
                this.updateFormCooldownUI(remaining);
            }
        }, 1000);
    }

    updateFormCooldownUI(seconds) {
        if (this.feedbackMsg) {
            this.feedbackMsg.innerText = `Aguarde ${this.formatTime(seconds)} para enviar outra reclamação.`;
            this.feedbackMsg.className = "feedback-msg warning";
        }
    }

    startThankYouCooldown(seconds) {
        if (!this.newReportBtn) return;

        this.newReportBtn.disabled = true;
        this.newReportBtn.innerText = "Enviar nova reclamação";
        this.updateThankYouCooldownUI(seconds);

        clearInterval(this.cooldownInterval);
        this.cooldownInterval = setInterval(() => {
            const remaining = this.getRemainingSeconds();
            if (remaining <= 0) {
                clearInterval(this.cooldownInterval);
                if (this.cooldownInfo) {
                    this.cooldownInfo.innerText = "Você já pode enviar uma nova reclamação.";
                }
                this.newReportBtn.disabled = false;
            } else {
                this.updateThankYouCooldownUI(remaining);
            }
        }, 1000);
    }

    updateThankYouCooldownUI(seconds) {
        if (this.cooldownInfo) {
            this.cooldownInfo.innerText = `Novo envio liberado em ${this.formatTime(seconds)}.`;
        }
    }

    async handleSubmit(event) {
        event.preventDefault();
        if (this.isSubmitting) return;

        const remaining = this.getRemainingSeconds();
        if (remaining > 0) {
            this.startFormCooldownLock(remaining);
            return;
        }

        this.isSubmitting = true;
        this.submitBtn.disabled = true;
        this.submitBtn.innerText = "Enviando...";
        if (this.feedbackMsg) {
            this.feedbackMsg.innerText = "Processando seu relato...";
            this.feedbackMsg.className = "feedback-msg info";
        }

        const formData = new FormData(this.form);
        const payload = Object.fromEntries(formData.entries());

        try {
            const [response] = await Promise.all([
                fetch(this.form.action, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                }),
                this.sleep(VISUAL_DELAY_MS)
            ]);

            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status}`);
            }

            this.setCooldown(COOLDOWN_SECONDS);
            this.showThankYouScreen();
        } catch (error) {
            console.error("Erro ao enviar formulário:", error);
            if (this.feedbackMsg) {
                this.feedbackMsg.innerText = "Não foi possível enviar sua reclamação agora. Tente novamente.";
                this.feedbackMsg.className = "feedback-msg error";
            }
            this.submitBtn.disabled = false;
            this.submitBtn.innerText = "Reportar";
        } finally {
            this.isSubmitting = false;
        }
    }

    showThankYouScreen() {
        this.form.classList.add("hidden");
        if (this.subtitle) this.subtitle.classList.add("hidden");
        this.thankYouView.classList.remove("hidden");
        this.startThankYouCooldown(this.getRemainingSeconds());
    }

    resetToForm() {
        if (this.getRemainingSeconds() > 0) return;

        this.form.reset();
        if (this.feedbackMsg) {
            this.feedbackMsg.innerText = "";
            this.feedbackMsg.className = "feedback-msg";
        }
        this.submitBtn.disabled = false;
        this.submitBtn.innerText = "Reportar";

        this.thankYouView.classList.add("hidden");
        if (this.subtitle) this.subtitle.classList.remove("hidden");
        this.form.classList.remove("hidden");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const app = new CanoasReportaForm();
    app.init();
});