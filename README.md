Regex Data Extraction Project 

Regex Data Extraction Project is an open-source project that enables users to extract data with regular expressions through a series of steps. 

Description
This project has been used to extract structured information from raw text by the use of regular expressions.
The input is the simulation of the data that is returned by an external API, and that can include valid data and unsafe content.

The program reads the text and retrieves valuable information, and ignores the harmful one.

Extracted Data Types
The program can extract the following:
- Email addresses
- URLs
- Phone numbers
- Credit card numbers
- Time formats (12-hour and 24-hour)
- Safe HTML tags

Security Considerations
To handle untrusted input:
- URLs and JavaScripts that are malicious are ignored.
- SQL-like and script tags are considered to be unsafe.
- Confidential information like emails and credit cards is censored before delivery.

This makes the data that is extracted can be shown.

 Input
As input is given in the form of raw text, as would be returned by an API.
An example input file is found in the samples/input.txt.

Output
The data is stored in a structured form in a JSON file:
`samples/output.json`

Sensitive values are covered with masks to avoid exposure of data.

How to Run
```bash
node src/extractor.js




