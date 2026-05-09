import { Router } from 'express';

import JsonHelloController from '../app/Http/Controllers/JsonHelloController.js';
import WebhookHelloController from '../app/Http/Controllers/WebhookController.js';

import CompanyCreateHubspotCommand from '../app/Commands/CompanyCreateHubspotCommand.js';
import CompanyListHubspotCommand from '../app/Commands/CompanyListHubspotCommand.js';

export default (function () {

    const router = Router();

    router.post('/webhook', WebhookHelloController);

    router.get('/', JsonHelloController);

    // CRIAR COMPANY
    router.get('/hubspot-create-company', async (request, response) => {

        await CompanyCreateHubspotCommand.handle();

        response.json({
            success: true,
            message: 'Company criada com sucesso'
        });

    });

    // LISTAR COMPANIES
    router.get('/hubspot-list-company', async (request, response) => {

        await CompanyListHubspotCommand.handle();

        response.json({
            success: true,
            message: 'Companies listadas'
        });

    });

    return router;

})();