const cluster = require('cluster');

const os = require('os');

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
    console.log(`Master process ${process.pid} is running`);

    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died`);
        console.log('Starting new worker...');
        cluster.fork();
    });

} else {
    require('../Api'); 

    
}




// cluster of Node.js processes to take advantage of multi-core systems and to handle more load by distributing the work across multiple processes.
// Each worker process runs an instance of the application, allowing it to handle incoming requests concurrently. If a worker process dies,
// the master process will automatically fork a new one to replace it, ensuring high availability and reliability of the application.






