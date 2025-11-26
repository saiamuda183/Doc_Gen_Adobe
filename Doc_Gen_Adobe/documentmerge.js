import {
  ServicePrincipalCredentials,
  PDFServices,
  MimeType,
  DocumentMergeParams,
  OutputFormat,
  DocumentMergeJob,
  DocumentMergeResult,
  SDKError,
  ServiceUsageError,
  ServiceApiError,
} from '@adobe/pdfservices-node-sdk';
import {
  createReadStream,
  createWriteStream,
  readFileSync,
  existsSync,
  mkdirSync,
} from 'fs';
import { config } from 'dotenv';

config();

(async () => {
  let readStream;
  try {
    // Initial setup, create credentials instance
    const credentials = new ServicePrincipalCredentials({
      clientId: process.env.PDF_SERVICES_CLIENT_ID,
      clientSecret: process.env.PDF_SERVICES_CLIENT_SECRET,
      organizationId: process.env.PDF_SERVICES_ORGANIZATION_ID,
    });

    // Creates a PDF Services instance
    const pdfServices = new PDFServices({ credentials });

    // Creates an asset(s) from source file(s) and upload
    readStream = createReadStream('./receiptTemplate.docx');
    const inputAsset = await pdfServices.upload({
      readStream,
      mimeType: MimeType.DOCX,
    });

    // Setup input data for the document merge process
    const jsonDataForMerge = JSON.parse(
      readFileSync('./receipt.json', 'utf-8'),
    );

    // Create parameters for the job
    const params = new DocumentMergeParams({
      jsonDataForMerge,
      outputFormat: OutputFormat.DOCX,
    });

    // Creates a new job instance
    const job = new DocumentMergeJob({ inputAsset, params });

    // Submit the job and get the job result
    const pollingURL = await pdfServices.submit({ job });
    const pdfServicesResponse = await pdfServices.getJobResult({
      pollingURL,
      resultType: DocumentMergeResult,
    });

    // Get content from the resulting asset(s)
    const resultAsset = pdfServicesResponse.result.asset;
    const streamAsset = await pdfServices.getContent({ asset: resultAsset });

    // Generate a timestamp
    const timestamp = new Date().toISOString().replace(/[:.-]/g, '');

    // Define the output directory and ensure it exists
    const outputDir = './output';
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir);
    }

    // Create the output file path with the timestamp
    const outputFilePath = `${outputDir}/generateDOCXOutput_${timestamp}.docx`;
    console.log(`Saving asset at ${outputFilePath}`);

    // Create a write stream and copy stream asset's content to it
    const writeStream = createWriteStream(outputFilePath);
    streamAsset.readStream.pipe(writeStream);
  } catch (err) {
    if (
      err instanceof SDKError ||
      err instanceof ServiceUsageError ||
      err instanceof ServiceApiError
    ) {
      console.error('Exception encountered while executing operation', err);
    } else {
      console.error('Exception encountered while executing operation', err);
    }
  } finally {
    readStream?.destroy();
  }
})();
