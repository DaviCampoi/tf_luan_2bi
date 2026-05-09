import axios from "axios";

export default {

    name: 'hubspot-create-company',
    description: 'Create Company in Hubspot',

    arguments: {

    },

    handle: async function () {

        const hubspotToken = process.env.HUBSPOT_API_TOKEN;

        if (!hubspotToken) {
            console.error('HUBSPOT_API_TOKEN is not set in the environment variables.');
            return;
        }

        const url = `https://api.hubapi.com/crm/v3/objects/companies`;

        console.log(url);

        const response = await axios.post(url, {

            properties: {

                name: "BF Tapeçaria",
                address: "Rua Central, 123",
                city: "São Paulo"

            }

        }, {

            headers: {
                'Authorization': `Bearer ${hubspotToken}`
            }

        });

        console.log(response.data);
    }
}