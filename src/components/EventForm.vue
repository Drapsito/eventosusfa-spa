<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
    event: {
        type: Object,
        default: null
    },
    errors: {
        type: Object,
        default: () => ({})
    },
    saving: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['save', 'cancel']);

const form = ref({
    title: '',
    description: '',
    date: '',
    location: ''
});

watch(() => props.event, (event) => {
    form.value = event
        ? {
            title: event.title,
            description: event.description || '',
            date: event.date,
            location: event.location
        }
        : {
            title: '',
            description: '',
            date: '',
            location: ''
        };
}, { immediate: true });

function submitForm() {
    emit('save', { ...form.value });
}
</script>

<template>
    <form class="event-form" @submit.prevent="submitForm">
        <h2>{{ event ? 'Editar evento' : 'Registrar evento' }}</h2>

        <label for="title">Título</label>
        <input id="title" v-model="form.title" type="text" maxlength="255">
        <small v-if="errors.title" class="field-error">{{ errors.title[0] }}</small>

        <label for="description">Descripción</label>
        <textarea id="description" v-model="form.description"></textarea>
        <small v-if="errors.description" class="field-error">{{ errors.description[0] }}</small>

        <label for="date">Fecha</label>
        <input id="date" v-model="form.date" type="date">
        <small v-if="errors.date" class="field-error">{{ errors.date[0] }}</small>

        <label for="location">Ubicación</label>
        <input id="location" v-model="form.location" type="text" maxlength="255">
        <small v-if="errors.location" class="field-error">{{ errors.location[0] }}</small>

        <div class="form-buttons">
            <button type="submit" :disabled="saving">
                {{ saving ? 'Guardando...' : 'Guardar evento' }}
            </button>
            <button type="button" @click="emit('cancel')" :disabled="saving">
                Cancelar
            </button>
        </div>
    </form>
</template>

<style scoped>
.event-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: white;
    padding: 20px;
    border-radius: 10px;
    border: 1px solid #ddd;
    margin-bottom: 25px;
}

.event-form h2 {
    color: #243b63;
}

.event-form input,
.event-form textarea {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font: inherit;
}

.event-form textarea {
    min-height: 80px;
    resize: vertical;
}

.field-error {
    color: #c62828;
}

.form-buttons {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

.form-buttons button {
    padding: 10px 16px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.form-buttons button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}
</style>