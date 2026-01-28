// Configuración inicial del mapa
const map = L.map('map').setView([40.4167, -3.7037], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let tempMarker = null;

map.on('click', function(e) {
    const { lat, lng } = e.latlng;

    // Prevención de duplicados: Si ya hay uno editándose, lo quitamos
    if (tempMarker) map.removeLayer(tempMarker);

    // 1. Feedback Inmediato: Marcador temporal
    tempMarker = L.marker([lat, lng], {
        draggable: false,
        opacity: 0.7 // Visualmente "temporal"
    }).addTo(map);

    // 2. Popup de confirmación (Prevención de errores)
    const popupContent = `
        <div class="popup-container">
            <strong>¿Guardar este punto?</strong><br>
            <small>${lat.toFixed(4)}, ${lng.toFixed(4)}</small><br><br>
            <button onclick="confirmarGuardado(${lat}, ${lng})" class="btn-save">Sí, guardar</button>
            <button onclick="cancelarPunto()" class="btn-cancel">Cancelar</button>
        </div>
    `;

    tempMarker.bindPopup(popupContent).openPopup();
});

// 3. Lógica de envío con Feedback de Latencia
async function confirmarGuardado(lat, lng) {
    // Feedback de "Cargando": Cambiamos el popup y el estilo del marcador
    tempMarker.getPopup().setContent("⏳ Guardando punto...");
    tempMarker.getElement().style.filter = "grayscale(100%) brightness(1.5)"; // Efecto visual de espera

    try {
        const response = await fetch('/guardar_punto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat, lng })
        });

        if (response.ok) {
            // Éxito: Feedback visual final
            tempMarker.setOpacity(1);
            tempMarker.getElement().style.filter = "hue-rotate(120deg)"; // Cambia a verde
            tempMarker.getPopup().setContent("✅ ¡Guardado con éxito!");
            
            // Auto-cerrar después de 1.5s
            setTimeout(() => {
                tempMarker.closePopup();
                tempMarker = null; // Liberamos la referencia para el siguiente clic
            }, 1500);
        } else {
            throw new Error("Error en servidor");
        }
    } catch (error) {
        tempMarker.getPopup().setContent("❌ Error al conectar.");
        tempMarker.getElement().style.filter = "hue-rotate(0deg)";
        console.error(error);
    }
}

function cancelarPunto() {
    if (tempMarker) {
        map.removeLayer(tempMarker);
        tempMarker = null;
    }
}