import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class RandomApi implements ICredentialType {
	name = 'randomApi';
	displayName = 'Random.org API';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'Authorization': '={{$credentials.apiKey ? `Bearer ${$credentials.apiKey}` : ""}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://www.random.org',
			url: '/integers/?num=1&min=1&max=1&col=1&base=10&format=plain&rnd=new',
		},
	};
}
