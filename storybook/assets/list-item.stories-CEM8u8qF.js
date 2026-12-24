import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,i as n,n as r,r as i,t as a}from"./list-item-BRMyplQW.js";import{a as o,t as s}from"./dist-DBxFy0XI.js";import{n as c,t as l}from"./icon-BK6bpawG.js";import{n as u,t as d}from"./elem-builder-C1NrXFOM.js";import{n as f,t as p}from"./flat-button-BP3AvAYi.js";var m,h,g;function init_list_item_stories(){return(init_list_item_stories=e((()=>{t(),s(),f(),c(),u(),r(),m={title:`Irrtirer/Components/List Item`,component:a,tags:[`autodocs`],decorators:[o({imports:[n,i,p,l]})],argTypes:{text:{description:`Projected text.`,control:`text`,table:{category:`playground`}},showActions:{description:"Projects an icon button into the `actions` slot.",control:`boolean`,table:{category:`playground`}},draggable:{description:"Wraps the item in a `cdkDrag` element inside a `cdkDropList`.",control:`boolean`,table:{category:`playground`}}}},h={args:{text:`Lorem ipsum`,showActions:!1,draggable:!1,selected:!1},render:e=>{let t=d(`ids-flat-button`).withAttribute(`actions`).withClass(`button-size-8`,`button-content-fg-muted`).withInput(`ariaLabel`,`Lorem ipsum`).withContent(d(`ids-icon`).withClass(`icon-weight-400`).withInput(`name`,`more_vert`)),n=d(`app-list-item`).withInput(`selected`,e.selected,!1).withContent(e.text,e.showActions&&t),r=d(`div`).withAttribute(`cdkDropList`).withContent(d(`div`).withAttribute(`cdkDrag`).withContent(n));return{props:e,template:(e.draggable?r:n).build()}}},g=[`Default`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        text: 'Lorem ipsum',
        showActions: false,
        draggable: false,
        selected: false,
    },
    render: (args) => {
        const actionButton = elem('ids-flat-button')
            .withAttribute('actions')
            .withClass('button-size-8', 'button-content-fg-muted')
            .withInput('ariaLabel', 'Lorem ipsum')
            .withContent(elem('ids-icon').withClass('icon-weight-400').withInput('name', 'more_vert'));

        const listItem = elem('app-list-item')
            .withInput('selected', args.selected, false)
            .withContent(args.text, args.showActions && actionButton);

        const draggableListItem = elem('div').withAttribute('cdkDropList').withContent(elem('div').withAttribute('cdkDrag').withContent(listItem));

        return {
            props: args,
            template: (args.draggable ? draggableListItem : listItem).build(),
        };
    },
}`,...h.parameters?.docs?.source}}}})))()}init_list_item_stories();export{h as Default,g as __namedExportsOrder,m as default};