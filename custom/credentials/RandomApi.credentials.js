"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RandomApi = void 0;
class RandomApi {
    name = 'randomApi';
    displayName = 'Random.org API';
    properties = [
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            default: '',
        },
    ];
    authenticate = {
        type: 'generic',
        properties: {
            headers: {
                'Authorization': '={{$credentials.apiKey ? `Bearer ${$credentials.apiKey}` : ""}}',
            },
        },
    };
    test = {
        request: {
            baseURL: 'https://www.random.org',
            url: '/integers/?num=1&min=1&max=1&col=1&base=10&format=plain&rnd=new',
        },
    };
}
exports.RandomApi = RandomApi;
