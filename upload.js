const AWS = require("aws-sdk");

module.exports.upload = async (bucketName, fileName, jsonObject) => {
  // Configure AWS with your access and secret key. (It's recommended to use environment variables or AWS credentials file)
  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION,
  });

  // Create an S3 instance
  const s3 = new AWS.S3();
  // Convert JSON object to string and then to a buffer
  const jsonContent = Buffer.from(JSON.stringify(jsonObject));

  // Set up parameters for the S3 upload
  const params = {
    Bucket: bucketName,
    Key: fileName,
    Body: jsonContent,
    StorageClass: "DEEP_ARCHIVE", // Or 'DEEP_ARCHIVE' for even cheaper storage with longer access times
    ContentType: "application/json", // Setting content type as JSON
  };

  // Upload the file
  s3.upload(params, function (err, data) {
    if (err) {
      console.log("Error uploading data: ", err.message);
    } else {
      console.log(
        "Successfully uploaded data to " + bucketName + "/" + fileName
      );
    }
  });
};
