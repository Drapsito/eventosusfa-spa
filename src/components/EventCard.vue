<script setup>
defineProps({
    event: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['edit']);

function formatDate(date) {
    return new Date(date + 'T00:00:00').toLocaleDateString('es-BO', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}
</script>

<template>
    <article class="event-card">
        <h2>{{ event.title }}</h2>

        <p>{{ event.description }}</p>

        <div class="event-info">
            <p>
                <strong>Fecha:</strong>
                {{ formatDate(event.date) }}
            </p>

            <p>
                <strong>Ubicación:</strong>
                {{ event.location }}
            </p>
        </div>

        <button @click="emit('edit', event)">
            Editar
        </button>
    </article>
</template>

<style scoped>
.event-card {
    background: white;
    padding: 20px;
    border-radius: 10px;
    border: 1px solid #ddd;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
}

.event-card h2 {
    margin-top: 0;
    color: #243b63;
}

.event-card p {
    color: #555;
    line-height: 1.5;
}

.event-info {
    margin-top: 15px;
    border-top: 1px solid #eee;
    padding-top: 10px;
}

.event-card button {
    padding: 10px 16px;
    background: #243b63;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}
</style>