import {
    IDataObject,
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
} from 'n8n-workflow';

import { IRequestOptions } from 'n8n-workflow';

export class Random implements INodeType {
    description: INodeTypeDescription = {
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

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const returnData: IDataObject[] = [];

        for (let i = 0; i < items.length; i++) {
            const operation = this.getNodeParameter('operation', i) as string;

            if (operation === 'trueRandom') {
                const min = this.getNodeParameter('min', i) as number;
                const max = this.getNodeParameter('max', i) as number;

                if (!isFinite(min) || !isFinite(max) || !Number.isInteger(min) || !Number.isInteger(max)) {
                    throw new Error('Min e Max devem ser números inteiros.');
                }
                if (min > max) {
                    throw new Error('Min não pode ser maior que Max.');
                }

                const options: IRequestOptions = {
                    method: 'GET',
                    uri: `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`,
                    json: false,
                };

                // Faz a requisição
                const response = await this.helpers.request!(options) as string;

                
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