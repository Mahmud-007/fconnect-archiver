const converter =(date)=>{
    // const dateTimeString = date;
    // const dateObject = new Date(dateTimeString);
    const dateString = date.split('T')[0];
    return dateString;
}
module.exports.getFileName = (from,to,index)=>{
    const fromDate = converter(from);
    const toDate = converter(to);

    const fileName = `${fromDate}---${toDate}---${index}.json`;

    return fileName;
}
