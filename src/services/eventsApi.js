const API_URL = import.meta.env.VITE_API_URL;

export async function getEvents() {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
        throw new Error('Error al obtener los eventos');
    }

    const data = await response.json();

    return data.data;
}

export async function createEvent(event) {
    const response = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(event)
    });

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.message || 'Error al crear el evento');
        error.status = response.status;
        error.errors = data.errors || {};
        throw error;
    }

    return data.data;
}

export async function updateEvent(id, event) {
    const response = await fetch(`${API_URL}/events/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(event)
    });

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.message || 'Error al actualizar el evento');
        error.status = response.status;
        error.errors = data.errors || {};
        throw error;
    }

    return data.data;
}
