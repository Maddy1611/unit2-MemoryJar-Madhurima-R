const API_URL = 'http://localhost:8080/api/memory-details';

export const getAllMemories = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch memories");
    }

    return response.json();
};

export const getMemoryById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch memory");
    }

    return response.json();
};

export const addMemory = async (memory) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(memory),
    });

    if (!response.ok) {
        throw new Error("Failed to add memory");
    }

    return response.json();
};

export const updateMemory = async (id, memory) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(memory),
    });

    if (!response.ok) {
        throw new Error("Failed to update memory");
    }

    return response.json();
};

export const deleteMemory = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete memory");
    }
};


export const addMemoryWithImage = async (memory, image) => {

    const formData = new FormData();

    formData.append(
        "memory",
        new Blob([JSON.stringify(memory)], {
            type: "application/json"
        })
    );

    formData.append("image", image);

    const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to upload memory and image");
    }

    return response.json();
};

export const toggleFavorite = async (id) => {
    const response = await fetch (`${API_URL}/${id}/favorite`, {
        method: "PATCH"
    });
    if (!response.ok){
        throw new Error ("Failed to update favorite status");
    }
    return await response.json();
};
