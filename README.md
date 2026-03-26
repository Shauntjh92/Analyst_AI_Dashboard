<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a name="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]



<!-- PROJECT LOGO -->
<br />
<div align="center">

<h3 align="center">Analyst AI Dashboard</h3>

  <p align="center">
    A local full-stack tool that lets you upload a CSV or Excel file and instantly receive computed statistics plus AI-generated insights — powered entirely by a local Ollama LLM with no external API required.
    <br />
    <a href="https://github.com/Shauntjh92/Analyst_AI_Dashboard"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Shauntjh92/Analyst_AI_Dashboard/issues">Report Bug</a>
    ·
    <a href="https://github.com/Shauntjh92/Analyst_AI_Dashboard/issues">Request Feature</a>
  </p>
</div>



<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project

Analyst AI Dashboard is a local, privacy-first data analysis tool. Drag and drop any CSV or Excel file and get:

- **Dataset overview** — row/column counts, data types, null percentages, unique value counts
- **Descriptive statistics** — mean, std, min/max, quartiles for all numeric columns
- **AI-generated insights** — executive summary, data quality issues, notable patterns, and recommended next steps, all produced by a locally-running LLM via [Ollama](https://ollama.com)

No cloud API calls, no data leaves your machine.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With

* [![FastAPI][FastAPI-shield]][FastAPI-url]
* [![React][React.js]][React-url]
* [![Vite][Vite-shield]][Vite-url]
* [![TailwindCSS][Tailwind-shield]][Tailwind-url]
* [![Pandas][Pandas-shield]][Pandas-url]
* [![Ollama][Ollama-shield]][Ollama-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- [Ollama](https://ollama.com) installed via Homebrew

```sh
brew install ollama
ollama pull llama3.2   # ~2 GB download, one-time
```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Shauntjh92/Analyst_AI_Dashboard.git
   cd Analyst_AI_Dashboard
   ```

2. Set up the backend
   ```sh
   cd backend
   python3.9 -m venv .venv
   .venv/bin/pip install -r requirements.txt
   cp .env.example .env          # edit if you want a different model
   ```

3. Install frontend dependencies
   ```sh
   cd ../frontend
   npm install
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- USAGE EXAMPLES -->
## Usage

Start all three services (each in its own terminal):

```sh
# 1 — Ollama daemon
brew services start ollama

# 2 — Backend  (http://localhost:8000)
cd backend
.venv/bin/uvicorn app.main:app --reload

# 3 — Frontend  (http://localhost:5173)
cd frontend
npm run dev
```

Then open **http://localhost:5173**, drag and drop a `.csv` or `.xlsx` file, and click **Analyse**.

To stop:

```sh
pkill -f "uvicorn app.main:app"
pkill -f "vite"
```

### Environment variables (`backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `OLLAMA_MODEL` | `llama3.2` | Any model pulled via `ollama pull` |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Ollama daemon URL |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | CORS allowed origin |

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ROADMAP -->
## Roadmap

- [ ] Chart visualisations (histograms, correlation heatmap)
- [ ] Multi-file comparison
- [ ] Export insights as PDF
- [ ] Support streaming LLM responses

See the [open issues](https://github.com/Shauntjh92/Analyst_AI_Dashboard/issues) for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- CONTRIBUTING -->
## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- LICENSE -->
## License

Distributed under the MIT License. See `LICENSE` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- CONTACT -->
## Contact

Project Link: [https://github.com/Shauntjh92/Analyst_AI_Dashboard](https://github.com/Shauntjh92/Analyst_AI_Dashboard)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [Ollama](https://ollama.com) — local LLM runtime
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [FastAPI](https://fastapi.tiangolo.com)
* [Shields.io](https://shields.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/Shauntjh92/Analyst_AI_Dashboard.svg?style=for-the-badge
[contributors-url]: https://github.com/Shauntjh92/Analyst_AI_Dashboard/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Shauntjh92/Analyst_AI_Dashboard.svg?style=for-the-badge
[forks-url]: https://github.com/Shauntjh92/Analyst_AI_Dashboard/network/members
[stars-shield]: https://img.shields.io/github/stars/Shauntjh92/Analyst_AI_Dashboard.svg?style=for-the-badge
[stars-url]: https://github.com/Shauntjh92/Analyst_AI_Dashboard/stargazers
[issues-shield]: https://img.shields.io/github/issues/Shauntjh92/Analyst_AI_Dashboard.svg?style=for-the-badge
[issues-url]: https://github.com/Shauntjh92/Analyst_AI_Dashboard/issues
[license-shield]: https://img.shields.io/github/license/Shauntjh92/Analyst_AI_Dashboard.svg?style=for-the-badge
[license-url]: https://github.com/Shauntjh92/Analyst_AI_Dashboard/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/linkedin_username
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[FastAPI-shield]: https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi
[FastAPI-url]: https://fastapi.tiangolo.com
[Vite-shield]: https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev
[Tailwind-shield]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com
[Pandas-shield]: https://img.shields.io/badge/pandas-%23150458.svg?style=for-the-badge&logo=pandas&logoColor=white
[Pandas-url]: https://pandas.pydata.org
[Ollama-shield]: https://img.shields.io/badge/Ollama-000000?style=for-the-badge&logo=ollama&logoColor=white
[Ollama-url]: https://ollama.com
