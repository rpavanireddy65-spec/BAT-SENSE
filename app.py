from flask import Flask, send_from_directory
import webbrowser
import threading

app = Flask(__name__)

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/<path:filename>")
def files(filename):
    return send_from_directory(".", filename)

if __name__ == "__main__":

    print("BAT-SENSE PRO is starting...")

    threading.Timer(
        1.5,
        lambda: webbrowser.open(
            "http://127.0.0.1:5000"
        )
    ).start()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )