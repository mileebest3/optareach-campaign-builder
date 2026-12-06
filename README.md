<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# OptaReach Campaign Builder API Demo

## Overview
This project demonstrates campaigns workflows using the OptaReach API for Multi Platform and related outreach operations. Built with the OptaReach API.

## Features
- Campaign list
- Create campaign
- Edit campaign
- Delete campaign
- Platform filter
- Form validation

## Architecture
The project is built on a Next.js framework using TypeScript. It serves as a demonstration of OptaReach campaign endpoints to manage campaigns seamlessly.

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/optareach-campaign-builder.git
   cd optareach-campaign-builder
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Add your OptaReach API key to the `.env` file:
   ```env
   OPTAREACH_API_KEY=YOUR_API_KEY
   ```
5. Run the application:
   ```bash
   npm run dev
   ```

## Environment Variables
- `OPTAREACH_API_KEY`: Your OptaReach API key for authentication.

## API Usage
This application interacts with the public OptaReach API endpoints for managing campaign data. Refer to the [OptaReach API Documentation](https://docs.optareach.com/) for more details.

## Project Structure
```plaintext
/optareach-campaign-builder
|-- /pages               # Next.js pages
|-- /components          # React components
|-- /api                # API routes
|-- .gitignore
|-- .env.example
|-- package.json
|-- tsconfig.json
|-- README.md
``` 

## Contributing
Feel free to submit issues or pull requests. For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT License](LICENSE)

## Explore OptaReach
Explore OptaReach at [https://optareach.com](https://optareach.com).