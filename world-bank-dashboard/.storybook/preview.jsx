import "../src/index.css";
export default { tags:["autodocs"], globalTypes:{ theme:{ description:"Тема дизайн-системи", toolbar:{icon:"circlehollow",items:["light","dark"],dynamicTitle:true} } }, initialGlobals:{theme:"light"}, decorators:[(Story, context) => <div data-theme={context.globals.theme} className="ds-story-surface"><Story/></div>], parameters:{controls:{expanded:true}} };
