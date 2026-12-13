<script setup>
import { ref, onMounted, computed } from 'vue';
import EventCard from './components/EventCard.vue';
import EventForm from './components/EventForm.vue';
import {
    getEvents,
    createEvent,
    updateEvent
} from './services/eventsApi';

const events = ref([]);
const loading = ref(true);
const error = ref('');
const editingEvent = ref(null);
const formErrors = ref({});
const saving = ref(false);
const successMessage = ref('');

const totalEvents = computed(() => events.value.length);

async function loadEvents() {
    try {
        loading.value = true;
        error.value = '';
        events.value = await getEvents();
    } catch (err) {
        error.value = 'No se pudieron cargar los eventos. Verifica la conexión con el servidor.';
        console.error(err);
    } finally {
        loading.value = false;
    }
}

function editEvent(event) {
    editingEvent.value = event;
    formErrors.value = {};
    successMessage.value = '';
}

function cancelForm() {
    editingEvent.value = null;
    formErrors.value = {};
}

async function saveEvent(eventData) {
    try {
        saving.value = true;
        formErrors.value = {};
        error.value = '';
        successMessage.value = '';

        if (editingEvent.value) {
            const updatedEvent = await updateEvent(
                editingEvent.value.id,
                eventData
            );

            events.value = events.value.map(event =>
                event.id === updatedEvent.id ? updatedEvent : event
            );

            successMessage.value = 'Evento actualizado correctamente.';
        } else {
            const newEvent = await createEvent(eventData);
            events.value.push(newEvent);
            successMessage.value = 'Evento registrado correctamente.';
        }

        editingEvent.value = null;

    } catch (err) {
        if (err.status === 422) {
            formErrors.value = err.errors;
        } else {
            error.value = err.message || 'Ocurrió un error al guardar el evento.';
        }

        console.error(err);
    } finally {
        saving.value = false;
    }
}

onMounted(() => {
    loadEvents();
});
</script>

<template>
    <div class="page">
        <header class="topbar">
            <div class="topbar-content">
                <a href="#" class="brand">
                    <div class="brand-icon">U</div>
                    <div>
                        <strong>EVENTOS USFA</strong>
                        <span>Portal universitario</span>
                    </div>
                </a>

                <nav class="navigation">
                    <a href="#inicio" class="active">Inicio</a>
                    <a href="#eventos">Eventos</a>
                    <a href="#registro">Registrar evento</a>
                </nav>
            </div>
        </header>

        <main class="container" id="inicio">
            <section class="welcome">
                <div class="welcome-content">
                    <span class="eyebrow">UNIVERSIDAD SAN FRANCISCO DE ASÍS</span>
                    <h1>Conecta, participa y vive la experiencia universitaria.</h1>
                    <p>
                        Descubre las actividades, talleres y acontecimientos
                        que forman parte de nuestra comunidad universitaria.
                    </p>
                    <a href="#eventos" class="welcome-button">
                        Explorar eventos
                    </a>
                </div>

                <div class="welcome-decoration">
                    <div class="decoration-circle">USFA</div>
                </div>
            </section>

            <section class="summary">
                <div>
                    <span class="summary-label">ACTIVIDADES</span>
                    <h2>Eventos universitarios</h2>
                    <p>Consulta y administra los eventos disponibles.</p>
                </div>

                <div class="counter-card">
                    <span>Total de eventos</span>
                    <strong>{{ totalEvents }}</strong>
                </div>
            </section>

            <section class="content-grid" id="registro">
                <div class="form-panel">
                    <div class="panel-heading">
                        <span class="panel-icon">+</span>
                        <div>
                            <h2>{{ editingEvent ? 'Editar evento' : 'Nuevo evento' }}</h2>
                            <p>Completa la información de la actividad.</p>
                        </div>
                    </div>

                    <EventForm
                        :event="editingEvent"
                        :errors="formErrors"
                        :saving="saving"
                        @save="saveEvent"
                        @cancel="cancelForm"
                    />
                </div>

                <div class="events-panel" id="eventos">
                    <div class="panel-heading">
                        <div>
                            <span class="summary-label">AGENDA</span>
                            <h2>Lista de eventos</h2>
                            <p>Actividades registradas en el portal.</p>
                        </div>
                    </div>

                    <p v-if="successMessage" class="notice success">
                        {{ successMessage }}
                    </p>

                    <p v-if="error" class="notice error">
                        {{ error }}
                    </p>

                    <p v-if="loading" class="empty-state">
                        Cargando eventos...
                    </p>

                    <p v-else-if="events.length === 0" class="empty-state">
                        Todavía no hay eventos registrados.
                    </p>

                    <div v-else class="events-grid">
                        <EventCard
                            v-for="event in events"
                            :key="event.id"
                            :event="event"
                            @edit="editEvent"
                        />
                    </div>
                </div>
            </section>
        </main>

        <footer class="footer">
            <p>Eventos USFA · Portal de actividades universitarias</p>
            <span>Universidad San Francisco de Asís</span>
        </footer>
    </div>
</template>

<style scoped>
.page {
    min-height: 100vh;
}

.topbar {
    background: white;
    border-bottom: 1px solid var(--border);
}

.topbar-content {
    max-width: 1250px;
    min-height: 76px;
    margin: auto;
    padding: 12px 28px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 25px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--primary);
    text-decoration: none;
}

.brand-icon {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: var(--primary);
    color: white;
    font-size: 24px;
    font-weight: 800;
}

.brand strong,
.brand span {
    display: block;
}

.brand strong {
    font-size: 15px;
    letter-spacing: 1px;
}

.brand span {
    font-size: 12px;
    color: var(--muted);
}

.navigation {
    display: flex;
    gap: 28px;
}

.navigation a {
    color: var(--muted);
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
}

.navigation a:hover,
.navigation a.active {
    color: var(--accent);
}

.container {
    max-width: 1250px;
    margin: auto;
    padding: 35px 28px 60px;
}

.welcome {
    min-height: 300px;
    padding: 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    overflow: hidden;
    border-radius: 20px;
    background: linear-gradient(120deg, #142943, #285486);
    color: white;
    box-shadow: var(--shadow);
}

.welcome-content {
    max-width: 650px;
}

.eyebrow {
    color: #b9d6f5;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
}

.welcome h1 {
    max-width: 650px;
    margin: 18px 0;
    color: white;
    font-size: clamp(28px, 4vw, 42px);
    line-height: 1.15;
    letter-spacing: -1px;
}

.welcome p {
    max-width: 570px;
    color: #d5e1ef;
    line-height: 1.7;
    font-size: 15px;
    margin-bottom: 25px;
}

.welcome-button {
    display: inline-block;
    padding: 12px 20px;
    border-radius: 8px;
    background: white;
    color: var(--primary);
    text-decoration: none;
    font-weight: 700;
    font-size: 14px;
}

.welcome-button:hover {
    background: #e9f1fb;
}

.welcome-decoration {
    padding: 25px;
}

.decoration-circle {
    width: 180px;
    height: 180px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 50%;
    color: rgba(255, 255, 255, 0.8);
    font-size: 38px;
    font-weight: 800;
    background: rgba(255, 255, 255, 0.08);
}

.summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin: 38px 0 25px;
}

.summary-label {
    color: var(--accent);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
}

.summary h2 {
    margin: 7px 0;
    font-size: 25px;
}

.summary p,
.panel-heading p {
    color: var(--muted);
    font-size: 13px;
}

.counter-card {
    min-width: 150px;
    padding: 17px 22px;
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    box-shadow: var(--shadow);
}

.counter-card span,
.counter-card strong {
    display: block;
}

.counter-card span {
    color: var(--muted);
    font-size: 12px;
}

.counter-card strong {
    margin-top: 5px;
    color: var(--primary);
    font-size: 30px;
}

.content-grid {
    display: grid;
    grid-template-columns: minmax(280px, 0.85fr) minmax(0, 1.5fr);
    align-items: start;
    gap: 25px;
}

.form-panel,
.events-panel {
    min-width: 0;
    padding: 25px;
    background: white;
    border: 1px solid var(--border);
    border-radius: 14px;
    box-shadow: var(--shadow);
}

.panel-heading {
    display: flex;
    align-items: center;
    gap: 13px;
    margin-bottom: 22px;
}

.panel-heading h2 {
    margin: 0 0 5px;
    font-size: 19px;
}

.panel-icon {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: #eaf2fc;
    color: var(--accent);
    font-size: 25px;
}

.events-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 16px;
}

.notice {
    padding: 12px 15px;
    margin-bottom: 18px;
    border-radius: 8px;
    font-size: 13px;
}

.success {
    color: var(--success);
    background: #e9f7ef;
}

.error {
    color: var(--danger);
    background: #fcebea;
}

.empty-state {
    padding: 30px 15px;
    text-align: center;
    color: var(--muted);
    background: #f8fafc;
    border-radius: 10px;
}

.footer {
    padding: 25px;
    text-align: center;
    border-top: 1px solid var(--border);
    background: white;
}

.footer p {
    color: var(--primary);
    font-size: 13px;
    font-weight: 700;
}

.footer span {
    display: block;
    margin-top: 5px;
    color: var(--muted);
    font-size: 12px;
}

@media (max-width: 850px) {
    .content-grid {
        grid-template-columns: 1fr;
    }

    .welcome-decoration {
        display: none;
    }
}

@media (max-width: 600px) {
    .topbar-content {
        align-items: flex-start;
        flex-direction: column;
        padding: 15px 20px;
    }

    .navigation {
        width: 100%;
        gap: 18px;
        flex-wrap: wrap;
    }

    .container {
        padding: 20px 15px 40px;
    }

    .welcome {
        padding: 30px 23px;
        min-height: auto;
    }

    .summary {
        align-items: flex-start;
        flex-direction: column;
    }

    .counter-card {
        width: 100%;
    }

    .form-panel,
    .events-panel {
        padding: 18px;
    }
}
</style>
