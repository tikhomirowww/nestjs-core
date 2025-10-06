'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nestjs documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' : 'data-bs-target="#xs-controllers-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' :
                                            'id="xs-controllers-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' : 'data-bs-target="#xs-injectables-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' :
                                        'id="xs-injectables-links-module-AppModule-80ced7a40061f4e007d4afcc874a820a0c3e25c29b470e9aac1a7ff7a4609b893e86f3055f30f5ea09c30095ab18ec3e3eecade7be4324570e8c52f1961becb0"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' :
                                            'id="xs-controllers-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' :
                                        'id="xs-injectables-links-module-AuthModule-e9ee835b63b23f78a677e2a57fee9c1a4f8fdf6ae4e1cfe5e7475689990b4dd30788e7ccef61060d87cd50b2dd41d81f79ca41c1524c11466d58b842c5e7ac7b"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/BcryptProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BcryptProvider</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/MetaOptionsModule.html" data-type="entity-link" >MetaOptionsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' : 'data-bs-target="#xs-controllers-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' :
                                            'id="xs-controllers-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' }>
                                            <li class="link">
                                                <a href="controllers/MetaOptionsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MetaOptionsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' : 'data-bs-target="#xs-injectables-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' :
                                        'id="xs-injectables-links-module-MetaOptionsModule-13fa3a45d1a197c2699fd0088846e74ff66721c73df33853d5ccb254555a70168065427ea44d7f26d4145b6e1c701bf59c1954fc7b83eca475e6ef229f165971"' }>
                                        <li class="link">
                                            <a href="injectables/MetaOptionsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MetaOptionsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PaginationModule.html" data-type="entity-link" >PaginationModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PaginationModule-38b7554684808fbf6e5b8e36434240f5747691d6ca5de77b0e5bf448a922171d44433070cf91311542acea5d11c4dad00d3fc81e138583d4cfbc73d271503f50"' : 'data-bs-target="#xs-injectables-links-module-PaginationModule-38b7554684808fbf6e5b8e36434240f5747691d6ca5de77b0e5bf448a922171d44433070cf91311542acea5d11c4dad00d3fc81e138583d4cfbc73d271503f50"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PaginationModule-38b7554684808fbf6e5b8e36434240f5747691d6ca5de77b0e5bf448a922171d44433070cf91311542acea5d11c4dad00d3fc81e138583d4cfbc73d271503f50"' :
                                        'id="xs-injectables-links-module-PaginationModule-38b7554684808fbf6e5b8e36434240f5747691d6ca5de77b0e5bf448a922171d44433070cf91311542acea5d11c4dad00d3fc81e138583d4cfbc73d271503f50"' }>
                                        <li class="link">
                                            <a href="injectables/PaginationProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PaginationProvider</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' :
                                            'id="xs-controllers-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' :
                                        'id="xs-injectables-links-module-PostsModule-2bdc5e91b7606b969821d67306207a7e0eba06290d4756d8ebcbbe54a05320dce570c800b1220be597394bcd5d7f74c65fe9d037c91551dc01d0b218cc22f326"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/TagsModule.html" data-type="entity-link" >TagsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' : 'data-bs-target="#xs-controllers-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' :
                                            'id="xs-controllers-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' }>
                                            <li class="link">
                                                <a href="controllers/TagsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TagsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' : 'data-bs-target="#xs-injectables-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' :
                                        'id="xs-injectables-links-module-TagsModule-2b60892c01c553330c161922ba52c7d5fcc25ed2f5b69a533d3a99488a34d7ba48e8a9f0e1edfe14bb953abe7f2f7acf78c471be26a6a6dbe539d9a277484310"' }>
                                        <li class="link">
                                            <a href="injectables/TagsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TagsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/TemplatePlaygroundModule.html" data-type="entity-link" >TemplatePlaygroundModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' : 'data-bs-target="#xs-components-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' :
                                            'id="xs-components-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' }>
                                            <li class="link">
                                                <a href="components/TemplatePlaygroundComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TemplatePlaygroundComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' : 'data-bs-target="#xs-injectables-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' :
                                        'id="xs-injectables-links-module-TemplatePlaygroundModule-a48e698b66bad8be9ff3b78b5db8e15ee6bb54bd2575fdb1bb61a34e76437cc54b2e161854c3d6c97b4c751d05ff3a43b70b87ceffd46d3c5bf53f6f161e3044"' }>
                                        <li class="link">
                                            <a href="injectables/HbsRenderService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HbsRenderService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/TemplateEditorService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TemplateEditorService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ZipExportService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ZipExportService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' :
                                            'id="xs-controllers-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' :
                                        'id="xs-injectables-links-module-UsersModule-324781b7ac813e9b7e4ca7c8021646942392d3dbd94d6e33a86d50fce2a370635e0c3688dba8d860f1234602f26610928dcf5fad9d57b2a779b73199aa8a58c9"' }>
                                        <li class="link">
                                            <a href="injectables/CreateUserProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CreateUserProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UsersCreateMany.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersCreateMany</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/MetaOption.html" data-type="entity-link" >MetaOption</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Post.html" data-type="entity-link" >Post</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Tag.html" data-type="entity-link" >Tag</a>
                                </li>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreateManyUsersDto.html" data-type="entity-link" >CreateManyUsersDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptionsDto.html" data-type="entity-link" >CreatePostMetaOptionsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/createTagDto.html" data-type="entity-link" >createTagDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/DeleteUserParamDto.html" data-type="entity-link" >DeleteUserParamDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetPostsBaseDto.html" data-type="entity-link" >GetPostsBaseDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetPostsDto.html" data-type="entity-link" >GetPostsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUsersParamDto.html" data-type="entity-link" >GetUsersParamDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PaginationQueryDto.html" data-type="entity-link" >PaginationQueryDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchPostDto.html" data-type="entity-link" >PatchPostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SignInDto.html" data-type="entity-link" >SignInDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/HashingProvider.html" data-type="entity-link" >HashingProvider</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AccessTokenGuard.html" data-type="entity-link" >AccessTokenGuard</a>
                            </li>
                            <li class="link">
                                <a href="guards/AuthenticationGuard.html" data-type="entity-link" >AuthenticationGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/CompoDocConfig.html" data-type="entity-link" >CompoDocConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IActiveUserData.html" data-type="entity-link" >IActiveUserData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Paginated.html" data-type="entity-link" >Paginated</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Session.html" data-type="entity-link" >Session</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Template.html" data-type="entity-link" >Template</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});