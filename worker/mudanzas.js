// Entradas y ensayos que cambiaron de fecha o de título: la dirección anterior lleva a la vigente.
// Las claves y los destinos van sin la barra final.
export const MUDANZAS = {
    '/ensayos/2026-11-10-mi-trabajo-ahora-es-dirigir': '/ensayos/2026-10-23-mi-trabajo-ahora-es-dirigir',
    '/ensayos/2026-11-10-de-lo-que-soy-a-lo-que-hago': '/ensayos/2026-10-29-de-lo-que-soy-a-lo-que-hago',
    '/log/2026-10-30-elegi-con-que-ia-escribir-sin-saber-cual-era-cual': '/log/2026-11-03-elegi-con-que-ia-escribir-sin-saber-cual-era-cual',
    '/log/2026-10-27-corrijo-una-sola-vez': '/log/2026-10-22-le-pedi-el-mismo-video-a-dos-ia',
    '/log/2026-10-22-junte-de-donde-saco-imagenes-y-videos': '/log/2026-10-22-le-pedi-el-mismo-video-a-dos-ia',
    '/log/2026-11-14-le-saque-el-boton-de-aprobado-a-un-video': '/log/2026-11-14-rehice-un-video-que-estaba-bien-hecho',
    '/log/2026-11-19-ordene-los-posteos-por-lo-que-el-lector-ya-sabe': '/log/2026-11-19-estoy-usando-todo-lo-que-se-mas-que-nunca',
    '/log/2026-11-19-use-algo-que-aprendi-de-publicidad': '/log/2026-11-19-estoy-usando-todo-lo-que-se-mas-que-nunca',
    '/log/2026-11-19-estoy-usando-todo-lo-que-soy-mas-que-nunca': '/log/2026-11-19-estoy-usando-todo-lo-que-se-mas-que-nunca',
    '/log/2026-12-29-lo-que-pensaba-en-abril': '/log/2026-12-29-la-pregunta-que-me-llevo-a-2027',
    '/log/2026-12-18-dos-techos-de-madera': '/log/2026-12-18-la-idea-del-jueves-a-la-tarde',
    '/log/2026-12-18-esta-vez': '/log/2026-12-18-la-idea-del-jueves-a-la-tarde',
    '/log/2026-12-22-veinte-minutos-para-contestar': '/log/2026-12-22-empece-con-claude-y-segui-con-codex',
    '/log/2026-12-22-a-quien-le-estoy-haciendo-publicidad': '/log/2026-12-22-empece-con-claude-y-segui-con-codex',
};

export function mudanza(pathname) {
    const destino = MUDANZAS[pathname.replace(/\/$/, '')];
    return destino ? `${destino}/` : null;
}
