import { use } from 'react';
import db from './config/db.js';
import userDAO from './dao/userDAO.js';


(async function(){
    let dbs = new db();
    let userdao = new userDAO();

    
    await dbs.conectar();

    let result = await userdao.crear({ username: 'Martin', email: 'martin@example.com' });
    console.log(result);

    await userdao.crear({ username: 'Martin2', email: 'martin@example.com' });
    await userdao.crear({ username: 'Martin3', email: 'martin@example.com' });
    await userdao.crear({ username: 'Martin4', email: 'martin@example.com' });

    let eliminarResp = await userdao.eliminar(result);
    console.log(eliminarResp);

    await dbs.desconectar();

})();