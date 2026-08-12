const fs = require("fs");
const path = require("path");

exports.handler = async function () {
    try {
        const manifestPath = path.join(__dirname, 'audio-manifest.json');

        let audioFiles = [];
        if (fs.existsSync(manifestPath)) {
            const data = fs.readFileSync(manifestPath, 'utf8');
            audioFiles = JSON.parse(data);
        } else {
            // Manifest missing — return empty list to avoid bundling large files
            audioFiles = [];
        }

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