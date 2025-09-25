import {
    IDataObject,
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
} from 'n8n-workflow';

import { IRequestOptions } from 'n8n-workflow'; // obsoleto, mas funciona e é o que está nos docs

export class Random implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Random',
        name: 'random',
        icon: 'file:random.svg',
        group: ['transform'],
        version: 1,
        description: 'Gerardor de número random de random.org',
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
                        name: 'Gerador de Número Random verdadeiro',
                        value: 'trueRandom',
                        description: 'Generate a true random number using Random.org',
                        action: 'Generate random number',
                    },
                ],
                default: 'trueRandom',
                noDataExpression: true,
            },
            { // displays de min e max com numbers, como pedido.
                displayName: 'Min',
                name: 'min',
                type: 'number',
                default: 1,
                description: 'Valor mínimo',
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
                description: 'Valor máximo',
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

    // função execute unica, como pedido.
    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const returnData: IDataObject[] = [];

        for (let i = 0; i < items.length; i++) {
            const operation = this.getNodeParameter('operation', i) as string;

            if (operation === 'trueRandom') {
                const min = this.getNodeParameter('min', i) as number;
                const max = this.getNodeParameter('max', i) as number;

                if (!isFinite(min) || !isFinite(max) || !Number.isInteger(min) || !Number.isInteger(max)) { // validação de min e max
                    throw new Error('Min e Max devem ser números inteiros.');
                }
                if (min > max) {
                    throw new Error('Min não pode ser maior que Max.');
                }

                const options: IRequestOptions = {
                    method: 'GET',
                    uri: `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`, // endpoint da API entregue.
                    json: false,
                };

               
                const response = await this.helpers.request!(options) as string;

                
                const numStr = response.trim();
                const value = parseInt(numStr, 10);

                if (Number.isNaN(value)) {
                    throw new Error(`Resposta inválida do Random.org: "${numStr}"`);
                }

              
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