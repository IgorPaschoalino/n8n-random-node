"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
class Random {
    description = {
        displayName: 'Random',
        name: 'random',
        icon: 'file:random.svg',
        group: ['transform'],
        version: 1,
        description: 'True Random Number Generator via random.org',
        defaults: {
            name: 'Random',
        },
        inputs: ['main'],
        outputs: ['main'],
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                options: [
                    {
                        name: 'True Random Number Generator',
                        value: 'trueRandom',
                        description: 'Generate a true random number using Random.org',
                        action: 'Generate random number',
                    },
                ],
                default: 'trueRandom',
                noDataExpression: true,
            },
            {
                displayName: 'Min',
                name: 'min',
                type: 'number',
                default: 1,
                description: 'Minimum integer value (inclusive)',
                typeOptions: {
                    minValue: -2147483648,
                    maxValue: 2147483647,
                },
                required: true,
                displayOptions: {
                    show: {
                        operation: [
                            'trueRandom',
                        ],
                    },
                },
            },
            {
                displayName: 'Max',
                name: 'max',
                type: 'number',
                default: 100,
                description: 'Maximum integer value (inclusive)',
                typeOptions: {
                    minValue: -2147483648,
                    maxValue: 2147483647,
                },
                required: true,
                displayOptions: {
                    show: {
                        operation: [
                            'trueRandom',
                        ],
                    },
                },
            },
        ],
    };
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            const operation = this.getNodeParameter('operation', i);
            if (operation === 'trueRandom') {
                const min = this.getNodeParameter('min', i);
                const max = this.getNodeParameter('max', i);
                if (!isFinite(min) || !isFinite(max) || !Number.isInteger(min) || !Number.isInteger(max)) {
                    throw new Error('Min e Max devem ser números inteiros.');
                }
                if (min > max) {
                    throw new Error('Min não pode ser maior que Max.');
                }
                const options = {
                    method: 'GET',
                    uri: `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`,
                    json: false,
                };
                // Faz a requisição
                const response = await this.helpers.request(options);
                const numStr = response.trim();
                const value = parseInt(numStr, 10);
                if (Number.isNaN(value)) {
                    throw new Error(`Resposta inválida do Random.org: "${numStr}"`);
                }
                // Adiciona o objeto COMPLETO ao array de retorno UMA ÚNICA VEZ
                returnData.push({
                    min,
                    max,
                    random: value,
                    _raw: numStr,
                });
            }
        }
        return [this.helpers.returnJsonArray(returnData)];
    }
}
exports.Random = Random;
