import { UiAction } from '@servicenow/sdk/core'

UiAction({
    $id: Now.ID['ec351cd183b01f10429b6260ceaad3a3'],
    table: 'x_0221_fmqa_quiz',
    name: 'Full name',
    form: {
        showContextMenu: true,
    },
    client: {
        isUi11Compatible: true,
    },
    workspace: {
        clientScriptV2: `function onClick(g_form) {

}`,
    },
    messages: [],
    script: `gs.addInfoMessage(\`\${current.getValue('number')} - \${current.getValue('name')}\`)
`,
    showUpdate: true,
    showInsert: true,
})
