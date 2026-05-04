import algoliasearch from 'algoliasearch';
import instantsearch from 'instantsearch.js';
import { createInsightsMiddleware } from 'instantsearch.js/es/middlewares';
import {
  configure,
  searchBox,
  hits,
  pagination,
  refinementList,
} from 'instantsearch.js/es/widgets';
import aa from 'search-insights';

import resultHit from '../templates/result-hit';

const USER_TOKEN_STORAGE_KEY = 'algolia_demo_user_token';

function getUserToken() {
  if (typeof window === 'undefined') {
    return 'dev-token';
  }
  try {
    const existing = window.localStorage.getItem(USER_TOKEN_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{1,64}$/.test(existing)) {
      return existing;
    }
    let token =
      window.crypto && typeof window.crypto.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `anon_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    if (token.length > 64) {
      token = token.slice(0, 64);
    }
    window.localStorage.setItem(USER_TOKEN_STORAGE_KEY, token);
    return token;
  } catch (_err) {
    return `sess_${Date.now()}`;
  }
}

/**
 * @class ResultPage
 * @description Instant Search class to display content on main page.
 */
class ResultPage {
  constructor() {
    this._userToken = getUserToken();
    aa('setUserToken', this._userToken);

    this._registerClient();
    this._registerInsightsMiddleware();
    this._registerWidgets();
    this._startSearch();
  }

  _registerClient() {
    this._searchClient = algoliasearch(
      process.env.ALGOLIA_APP_ID,
      process.env.ALGOLIA_API_KEY
    );

    this._searchInstance = instantsearch({
      indexName: process.env.ALGOLIA_INDEX,
      searchClient: this._searchClient,
    });
  }

  _registerInsightsMiddleware() {
    this._searchInstance.use(
      createInsightsMiddleware({
        insightsClient: aa,
        insightsInitParams: {
          userToken: this._userToken,
        },
      })
    );
  }

  _registerWidgets() {
    this._searchInstance.addWidgets([
      configure({
        clickAnalytics: true,
        userToken: this._userToken,
      }),
      searchBox({
        container: '#searchbox',
      }),
      hits({
        container: '#hits',
        templates: {
          item: resultHit,
        },
      }),
      pagination({
        container: '#pagination',
      }),
      refinementList({
        container: '#brand-facet',
        attribute: 'brand',
      }),
      refinementList({
        container: '#categories-facet',
        attribute: 'categories',
      }),
    ]);
  }

  _startSearch() {
    this._searchInstance.start();
  }
}

export default ResultPage;
