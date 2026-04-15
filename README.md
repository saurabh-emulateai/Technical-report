# JSReport Technical Report Application

This application uses [jsreport](https://jsreport.net/) to generate professional technical penetration testing reports.

## Prerequisites

- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Installation

1. Navigate to the `jsreportapp` directory:
   ```bash
   cd jsreportapp
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

## Running the Application

To start the jsreport server, run:

```bash
npm start
```

By default, the server will start on [http://localhost:5488](http://localhost:5488).

## Generating the Report

### Via jsreport Studio (Recommended)

1. Open your web browser and go to [http://localhost:5488](http://localhost:5488).
2. In the left-hand entity tree, locate the **Templates** folder.
3. Click on the **technical-report** template.
4. Click the **Run** button at the top of the editor.
5. The report will be generated and displayed in the preview pane. You can download the PDF from there.

### Via Command Line interface (CLI)

If you have `jsreport-cli` installed or want to use the local version, you can render the report directly to a file:

```bash
npx jsreport render --template.name=technical-report --out=output.pdf
```

## Configuration

The application configuration can be found in `jsreport.config.json`. You can modify the `httpPort` if you need to run the server on a different port.

## Project Structure

- `data/`: Contains templates, assets, and data samples.
- `server.js`: The entry point for starting the jsreport server.
- `jsreport.config.json`: General configuration for the jsreport instance.
