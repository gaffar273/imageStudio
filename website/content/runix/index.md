# Runix documentation

Deploy an app from Git or a local folder, run it on your own hardware and share a live URL. This quickstart takes you from a fresh install to your first deployment.

## Install Runix

Install Git and start Docker with Compose. On Windows or macOS, use Docker Desktop with Linux containers. Run these commands on the machine that will host your apps.

```sh
git clone https://github.com/gaffar273/runix.git
cd runix
sh install.sh
```

```powershell
git clone https://github.com/gaffar273/runix.git
cd runix
.\install.ps1
```

> **Before you deploy**\
> Runix has access to the Docker socket. Only deploy code you trust. Keep the setup key private and create your first administrator account promptly.

The installer prints your dashboard URL. For offline starts, updates, custom ports and backups, see [Docker Compose installation](compose.md).

## Open the dashboard

1. On the Docker host, open the private dashboard at `http://127.0.0.1:4080`.
2. Create the first administrator account. Docker Engine 28 or newer supports keyless local setup. If prompted, enter the setup key printed by the installer. Keep port 4080 private.
3. Choose **Local network** to get started on this machine. For a public server, follow the [VPS and HTTPS guide](start/vps.md).

## Deploy your first app

1. Select **New project**. Paste a public Git repository URL, or [connect GitHub](deploy/github.md) to choose a private repository.
2. Set the project name, slug and branch. Choose **Server** for a web service or **Static site** for a folder of HTML files. For a monorepo, [set the root directory](deploy/monorepo.md).
3. Choose **Create project**, add any required **Environment variables**, then select **Deploy**.
4. Follow the build in **Deployments**. Once the status changes to **Live**, select **Open app**.

Prefer to start without a repository? [Install the CLI](deploy/cli.md) and [deploy a sample HTML page](deploy/static.md).

## Share the result

Open **General** in the project sidebar and choose **Get a public link** for a short demo. Anyone with the link can visit. Choose **Stop sharing** when you’re done.

For a permanent address, [connect a domain](domains.md) or [set up a Cloudflare Tunnel](start/cloudflare.md). If the app fails to load, [check the deployment and network](troubleshooting.md).
