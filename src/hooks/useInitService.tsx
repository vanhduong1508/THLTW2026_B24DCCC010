import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

const useInitService = (url: string, ip?: string) => {
	const finalIp = ip ?? ip3;

	const getService = (
		payload: { page?: number; limit?: number; condition?: any },
		path?: string,
		isAbsolutePath?: boolean,
	) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isAbsolutePath
			? `${finalIp}/${path}`
			: isMock
			? `/${url.replace(/^\//, '')}/${path ?? ''}`
			: `${finalIp}/${url}/${path ?? ''}`;
		return axios.get(finalPath, { params: payload });
	};

	const postService = (payload: any) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}` : `${finalIp}/${url}`;
		return axios.post(finalPath, payload);
	};

	const putService = (id: string | number, payload: any) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/${id}` : `${finalIp}/${url}/${id}`;
		return axios.put(finalPath, payload);
	};

	const putManyService = (ids: (string | number)[], update: any) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/many/ids` : `${finalIp}/${url}/many/ids`;
		return axios.put(finalPath, { ids, update });
	};

	const deleteService = (id: string | number, silent?: boolean) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/${id}` : `${finalIp}/${url}/${id}`;
		return axios.delete(finalPath, { data: { silent } });
	};

	const deleteManyService = (ids: (string | number)[], silent?: boolean) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/many/ids` : `${finalIp}/${url}/many/ids`;
		return axios.delete(finalPath, { data: { silent, ids } });
	};

	const getAllService = (payload?: { condition?: any; sort?: any }, path?: string) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/${path || 'many'}` : `${finalIp}/${url}/${path || 'many'}`;
		return axios.get(finalPath, { params: payload });
	};

	const getByIdService = (id: string | number) => {
		const isMock = url.startsWith('api/') || url.startsWith('/api/');
		const finalPath = isMock ? `/${url.replace(/^\//, '')}/${id}` : `${finalIp}/${url}/${id}`;
		return axios.get(finalPath);
	};

	const getImportHeaders = () => {
		return axios.get(`${finalIp}/${url}/import/definition`, { data: { silent: true } });
	};

	const getImportTemplate = () => {
		return axios.get(`${finalIp}/${url}/import/template/xlsx`, {
			responseType: 'arraybuffer',
		});
	};

	const postValidateImport = (payload: any) => {
		return axios.post(`${finalIp}/${url}/import/validate`, payload);
	};

	const postExecuteImport = (payload: any) => {
		return axios.post(`${finalIp}/${url}/import/insert`, payload);
	};

	const getExportFields = () => {
		return axios.get(`${finalIp}/${url}/export/definition`, { data: { silent: true } });
	};

	const postExport = (payload: { ids?: string[]; definitions: any[] }, params?: { condition?: any; filters?: any }) => {
		return axios.post(`${finalIp}/${url}/export/xlsx`, payload, {
			params,
			responseType: 'arraybuffer',
		});
	};

	return {
		getService,
		getByIdService,
		postService,
		putService,
		putManyService,
		deleteService,
		deleteManyService,
		getAllService,
		getImportHeaders,
		getImportTemplate,
		postValidateImport,
		postExecuteImport,
		getExportFields,
		postExport,
	};
};

export default useInitService;
