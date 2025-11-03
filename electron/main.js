const {app, BrowserWindow} = require('electron');
const path = require('path');

const createWindow = () => {
    //initialise a new window with electron
    const window = new BrowserWindow({
        width: 1800,
        height: 1100,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        },
    });

    window.loadURL('http://localhost:4000');

    //window.webContents.openDevTools();
};

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => { //triggers when activated (by accessibility features, etc)
        if(BrowserWindow.getAllWindows().length === 0) //check if there are any open windows before creating a new one
            createWindow();
    });
});

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin')
        app.quit(); //close app when all windows are closed
});