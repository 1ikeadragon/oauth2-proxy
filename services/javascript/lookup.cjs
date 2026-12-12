const axios = require("axios");

function directoryClient(origin, token, adapter) {
  return axios.create({
    baseURL: origin,
    allowAbsoluteUrls: false,
    maxRedirects: 0,
    headers: { Authorization: `Bearer ${token}` },
    ...(adapter ? { adapter } : {}),
  });
}

async function lookup(client, path) {
  return (await client.get(path)).data;
}

module.exports = { directoryClient, lookup };

if (require.main === module) {
  const client = directoryClient(process.env.DIRECTORY_ORIGIN, process.env.DIRECTORY_TOKEN);
  lookup(client, process.argv[2]).then(console.log).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
