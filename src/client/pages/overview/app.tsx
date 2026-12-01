import React, { useState, useEffect, Activity } from 'react'
import { TableService } from '../../services/TableService.js'

interface UiPage {
    sys_id: string
    name: string
    endpoint: string
}

export default function App() {
    const [uiPages, setUiPages] = useState<UiPage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getData = async () => {
        const ts = new TableService('sys_ui_page');
        setIsLoading(true);
        setError(null);
        try {
            const uiPageList: UiPage[] = await ts.list({
                sysparm_query: 'sys_scope=5fdf85b4835c1f90429b6260ceaad33b^ORDERBYname',
                sysparm_fields: 'sys_id,name,endpoint'
            })
            setUiPages(uiPageList);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load UI pages');
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (<>
        <Activity mode={isLoading ? "visible" : "hidden"}>
            loading...
        </Activity>

        <Activity mode={!isLoading ? "visible" : "hidden"}>
            {error && <p role="alert">{error}</p>}
            {!error && uiPages.length === 0 && <p>No UI pages found.</p>}
            <ul>
                {uiPages.map((uipage) => (
                    <li key={uipage.sys_id}>
                        <a href={`/${uipage.endpoint}`}>{uipage.name}</a>
                    </li>
                ))}
            </ul>
        </Activity>
    </>)
}
