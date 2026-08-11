const fs = require("fs");
const path = require("path");

exports.handler = async function () {
    try {
        let audioFolder = path.resolve(__dirname, '..', '..', 'audio');
        if (!fs.existsSync(audioFolder)) {
            audioFolder = path.join(process.cwd(), 'audio');
        }

        const files = fs.readdirSync(audioFolder);

        const audioFiles = files.filter(file => {
            const ext = path.extname(file).toLowerCase();

            return [
                ".mp3",
                ".wav",
                ".ogg",
                ".m4a",
                ".aac"
            ].includes(ext);
        });

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(audioFiles.map(name => ({ name })))
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                error: error.message
            })
        };
    }
};