const { app, BrowserWindow } = require("electron");

function createWindow() {

    const win = new BrowserWindow({
        width: 400,
        height: 300
    });

    win.loadURL(
        "http://localhost:5173"
    );
}

app.whenReady().then(createWindow);