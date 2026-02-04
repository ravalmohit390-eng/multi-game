from flask import Flask, render_template

app = Flask(__name__)

# This is required for Vercel
app.config['TEMPLATES_AUTO_RELOAD'] = True

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/game/snake')
def snake():
    return render_template('snake.html')

@app.route('/game/tictactoe')
def tictactoe():
    return render_template('tictactoe.html')

@app.route('/game/rps')
def rps():
    return render_template('rps.html')

@app.route('/game/memory')
def memory():
    return render_template('memory.html')

@app.route('/manifest.json')
def manifest():
    return app.send_static_file('manifest.json')

@app.route('/sw.js')
def sw():
    return app.send_static_file('sw.js')

if __name__ == '__main__':
    app.run(debug=True)
