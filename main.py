from flask import Flask, render_template, request, jsonify
import time

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/guardar_punto', methods=['POST'])
def guardar_punto():
    data = request.get_json()
    # Simulamos latencia para ver el feedback UX
    time.sleep(1.2) 
    print(f"Punto recibido: {data}")
    return jsonify({"status": "ok", "message": "Punto guardado en la base de datos"}), 201

if __name__ == '__main__':
    app.run(debug=True)