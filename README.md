# Minifier Benchmarks

A collection of regularly updated benchmarks for web page minifiers ([context](https://dev.to/j9t/on-the-need-for-neutral-maintained-minifier-metrics-5715)).

<!-- Oh no, GitHub -->
<div align="center">
	<a href="https://j9t.github.io/minifier-benchmarks/"><img src="https://j9t.github.io/minifier-benchmarks/logo.svg" alt="The Minifier Benchmarks Project." width="150" height="150"></a><br>
	Visit <a href="https://j9t.github.io/minifier-benchmarks/">the <strong>Minifier Benchmarks Project</strong> website</a> for interactive results.<br><br>
</div>

Two tests are run: One exclusively applying [HTML minification](#1-html-minification-compared) (with the most aggressive settings that do not impact conformance), the other [enabling all minification features](#2-maximum-minification-compared) the respective minifier offers that keep output conformant (this is play—it’s not a fair comparison and may exceed project needs).

* **👩‍💻 Minifier user?** Compare HTML minifiers [by HTML minification effectiveness](#1-html-minification-compared), [by maximum effectiveness](#2-maximum-minification-compared) (all conformant minification and tree-shaking options enabled), and by the respective processing times
* **🧑‍🏭 Minifier author?** [Add and configure your minifier and become a co-owner](https://github.com/j9t/minifier-benchmarks/compare)
* **💁 Innocent bystander?** [Please share observations and suggestions](https://github.com/j9t/minifier-benchmarks/issues)

## 0. Minifier Overview

| | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [HTML Minifier Terser](https://github.com/terser/html-minifier-terser) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Last npm update** | ![npm @swc/html](https://img.shields.io/npm/last-update/@swc/html) | ![npm HTML Minifier](https://img.shields.io/npm/last-update/html-minifier) | ![npm HTML Minifier Terser](https://img.shields.io/npm/last-update/html-minifier-terser) | n/a | ![npm htmlnano](https://img.shields.io/npm/last-update/htmlnano) | ![npm minify](https://img.shields.io/npm/last-update/@tdewolff/minify) | ![npm minify-html](https://img.shields.io/npm/last-update/@minify-html/node) | ![npm minimize](https://img.shields.io/npm/last-update/minimize) |
| **Socket health status** | [![Socket @swc/html](https://badge.socket.dev/npm/package/@swc/html)](https://socket.dev/npm/package/@swc/html) | [![Socket HTML Minifier](https://badge.socket.dev/npm/package/html-minifier)](https://socket.dev/npm/package/html-minifier) | [![Socket HTML Minifier Terser](https://badge.socket.dev/npm/package/html-minifier-terser)](https://socket.dev/npm/package/html-minifier-terser) | n/a | [![Socket htmlnano](https://badge.socket.dev/npm/package/htmlnano)](https://socket.dev/npm/package/htmlnano) | [![Socket minify](https://badge.socket.dev/npm/package/@tdewolff/minify)](https://socket.dev/npm/package/@tdewolff/minify) | [![Socket minify-html](https://badge.socket.dev/npm/package/@minify-html/node)](https://socket.dev/npm/package/@minify-html/node) | [![Socket minimize](https://badge.socket.dev/npm/package/minimize)](https://socket.dev/npm/package/minimize) |
| **GitHub sponsors** (please support your minifier) | [![Sponsors @swc/html](https://img.shields.io/github/sponsors/swc-project)](https://github.com/sponsors/swc-project) | [![Sponsors HTML Minifier](https://img.shields.io/github/sponsors/j9t)](https://github.com/sponsors/j9t) | [![Sponsors HTML Minifier Terser](https://img.shields.io/github/sponsors/terser)](https://github.com/sponsors/terser) | n/a | [![Sponsors htmlnano](https://img.shields.io/github/sponsors/maltsev)](https://github.com/sponsors/maltsev) | [![Sponsors minify](https://img.shields.io/github/sponsors/tdewolff)](https://github.com/sponsors/tdewolff) | [![Sponsors minify-html](https://img.shields.io/github/sponsors/wilsonzlin)](https://github.com/sponsors/wilsonzlin) | [![Sponsors minimize](https://img.shields.io/github/sponsors/Swaagie)](https://github.com/sponsors/Swaagie) |

<!--
| **Dependencies status** | ![Dependencies @swc/html](https://img.shields.io/depfu/dependencies/github/swc-project/swc) | ![Dependencies HTML Minifier](https://img.shields.io/depfu/dependencies/github/j9t/html-minifier) | ![Dependencies HTML Minifier Terser](https://img.shields.io/depfu/dependencies/github/terser/html-minifier-terser) | n/a | ![Dependencies htmlnano](https://img.shields.io/depfu/dependencies/github/maltsev/htmlnano) | ![Dependencies minify](https://img.shields.io/depfu/dependencies/github/tdewolff/minify) | ![Dependencies minify-html](https://img.shields.io/depfu/dependencies/github/wilsonzlin/minify-html) | ![Dependencies minimize](https://img.shields.io/depfu/dependencies/github/Swaagie/minimize) |
| **Code coverage** | ![Coverage @swc/html](https://img.shields.io/codecov/c/github/swc-project/swc) | ![Coverage HTML Minifier](https://img.shields.io/codecov/c/github/j9t/html-minifier) | ![Coverage HTML Minifier Terser](https://img.shields.io/codecov/c/github/terser/html-minifier-terser) | n/a | ![Coverage htmlnano](https://img.shields.io/codecov/c/github/maltsev/htmlnano) | ![Coverage minify](https://img.shields.io/codecov/c/github/tdewolff/minify) | ![Coverage minify-html](https://img.shields.io/codecov/c/github/wilsonzlin/minify-html) | ![Coverage minimize](https://img.shields.io/codecov/c/github/Swaagie/minimize) |
| **Quality score** | ![Quality @swc/html](https://img.shields.io/npms-io/quality-score/@swc/html) | ![Quality HTML Minifier](https://img.shields.io/npms-io/quality-score/html-minifier) | ![Quality HTML Minifier Terser](https://img.shields.io/npms-io/quality-score/html-minifier-terser) | n/a | ![Quality htmlnano](https://img.shields.io/npms-io/quality-score/htmlnano) | ![Quality minify](https://img.shields.io/npms-io/quality-score/@tdewolff/minify) | ![Quality minify-html](https://img.shields.io/npms-io/quality-score/@minify-html/node) | ![Quality minimize](https://img.shields.io/npms-io/quality-score/minimize) |
| **Unpacked size** | ![Size @swc/html](https://img.shields.io/npm/unpacked-size/@swc/html) | ![Size HTML Minifier](https://img.shields.io/npm/unpacked-size/html-minifier) | ![Size HTML Minifier Terser](https://img.shields.io/npm/unpacked-size/html-minifier-terser) | n/a | ![Size htmlnano](https://img.shields.io/npm/unpacked-size/htmlnano) | ![Size minify](https://img.shields.io/npm/unpacked-size/@tdewolff/minify) | ![Size minify-html](https://img.shields.io/npm/unpacked-size/@minify-html/node) | ![Size minimize](https://img.shields.io/npm/unpacked-size/minimize) |
-->

<!-- Auto-generated benchmarks, don't edit -->
## 1. HTML Minification Compared

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 86<br>(–18.4%) | ***84<br>(–19.9%)*** | 89<br>(–15.1%) | 86<br>(–18.5%) | n/a | 86<br>(–18.5%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 67 | 62<br>(–7.2%) | 62<br>(–7.4%) | 62<br>(–6.9%) | ***61<br>(–7.9%)*** | n/a | 61<br>(–7.7%) | 62<br>(–6.9%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–17.9%) | ***111<br>(–19.1%)*** | 114<br>(–16.8%) | 112<br>(–18.3%) | n/a | 113<br>(–17.5%) | 113<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.1%) | ***49<br>(–20.9%)*** | 51<br>(–19%) | 49<br>(–20.7%) | n/a | 50<br>(–19.9%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 479 | 425<br>(–11.3%) | 413<br>(–13.8%) | n/a | ***412<br>(–14%)*** | n/a | 429<br>(–10.5%) | 472<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 62<br>(–30.9%) | ***60<br>(–32.8%)*** | 64<br>(–28.9%) | 61<br>(–31.6%) | n/a | 63<br>(–29.8%) | 64<br>(–29.1%) |
| [Alianza Contra la Corrupción](https://alianzacontracorrupcion.es/) | 14 | 13<br>(–7.9%) | ***13<br>(–8%)*** | 13<br>(–6.1%) | 13<br>(–7.6%) | n/a | 13<br>(–7.6%) | 13<br>(–7.9%) |
| [Amnesty International](https://www.amnesty.org/en/) | 119 | 116<br>(–2.6%) | 116<br>(–2.9%) | 117<br>(–1.9%) | ***116<br>(–3%)*** | n/a | 116<br>(–2.5%) | 117<br>(–1.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 188 | 162<br>(–13.7%) | 159<br>(–15.3%) | 167<br>(–11.2%) | ***159<br>(–15.5%)*** | n/a | 163<br>(–13.2%) | 166<br>(–11.7%) |
| [Anti Corruption](https://info.anti-corruption.org/) | 246 | 233<br>(–5.5%) | ***231<br>(–6.1%)*** | 237<br>(–4%) | 234<br>(–5.1%) | n/a | 235<br>(–4.7%) | 236<br>(–4%) |
| [Archive Genocide](https://archivegenocide.com/) | 23 | 20<br>(–13.7%) | 20<br>(–13.8%) | 20<br>(–12.9%) | ***20<br>(–13.9%)*** | n/a | 20<br>(–13.8%) | 20<br>(–12.4%) |
| [Association for Progressive Communications](https://www.apc.org/) | 52 | 44<br>(–14%) | ***44<br>(–15.7%)*** | 45<br>(–13.1%) | 44<br>(–14.4%) | n/a | 44<br>(–14.2%) | 45<br>(–13.8%) |
| [BBC](https://www.bbc.co.uk/) | 768 | 758<br>(–1.4%) | ***756<br>(–1.6%)*** | n/a | 756<br>(–1.6%) | n/a | 759<br>(–1.2%) | 762<br>(–0.8%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 103 | 87<br>(–15.8%) | ***84<br>(–18.9%)*** | 89<br>(–13.7%) | 86<br>(–16.9%) | n/a | 87<br>(–15.4%) | 88<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.5%) | ***33<br>(–9%)*** | 35<br>(–2.3%) | 33<br>(–8.6%) | n/a | 33<br>(–8.5%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 273 | 256<br>(–6%) | ***207<br>(–24.1%)*** | 270<br>(–1.2%) | 211<br>(–22.8%) | n/a | 259<br>(–5.1%) | 269<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 53<br>(–24.8%) | ***53<br>(–24.8%)*** | 55<br>(–21.7%) | 53<br>(–24.8%) | n/a | 54<br>(–24.3%) | 55<br>(–21.9%) |
| [CERN](https://home.cern/) | 355 | 342<br>(–3.8%) | 339<br>(–4.5%) | n/a | ***336<br>(–5.3%)*** | n/a | 342<br>(–3.7%) | 343<br>(–3.4%) |
| [Citizen Lab](https://citizenlab.ca/) | 134 | 126<br>(–5.7%) | ***126<br>(–5.8%)*** | 127<br>(–4.7%) | 126<br>(–5.7%) | n/a | 126<br>(–5.4%) | 127<br>(–4.6%) |
| [Codeberg](https://codeberg.org/) | 34 | 31<br>(–9%) | ***30<br>(–9.6%)*** | 31<br>(–8.2%) | 31<br>(–9.2%) | n/a | 31<br>(–9.1%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 114<br>(–7.8%) | ***110<br>(–10.7%)*** | 116<br>(–6%) | 113<br>(–8.6%) | n/a | 114<br>(–7.7%) | 116<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 321 | 299<br>(–6.9%) | ***295<br>(–8.2%)*** | n/a | 296<br>(–7.9%) | n/a | 299<br>(–6.9%) | 301<br>(–6.3%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 112<br>(–1.3%) | ***111<br>(–1.9%)*** | 112<br>(–0.7%) | 112<br>(–1.3%) | n/a | 112<br>(–0.8%) | 112<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 114 | 101<br>(–11.5%) | ***100<br>(–12.5%)*** | 102<br>(–10%) | 101<br>(–10.9%) | n/a | 102<br>(–10.5%) | 103<br>(–9.6%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 278 | 222<br>(–20.4%) | ***219<br>(–21.5%)*** | 270<br>(–3%) | 220<br>(–21%) | n/a | 223<br>(–20%) | 270<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–29.2%) | 16<br>(–30.9%) | 16<br>(–27.7%) | ***16<br>(–31%)*** | n/a | 16<br>(–29.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 254 | 180<br>(–29.1%) | ***176<br>(–30.9%)*** | 184<br>(–27.7%) | 176<br>(–30.6%) | n/a | 180<br>(–29%) | 183<br>(–27.9%) |
| [DLR](https://www.dlr.de/) | 551 | 546<br>(–0.9%) | ***544<br>(–1.3%)*** | n/a | 545<br>(–1.1%) | n/a | 546<br>(–0.9%) | 548<br>(–0.5%) |
| [Doctors Against Genocide](https://doctorsagainstgenocide.org/) | 1 | <1 | <1 | <1 | <1 | n/a | <1 | <1 |
| [Documenting Genocide](https://documentinggenocide.com/) | 4 | 3<br>(–11.1%) | ***3<br>(–11.2%)*** | 3<br>(–8.8%) | 3<br>(–10.9%) | n/a | 3<br>(–11%) | 3<br>(–9.8%) |
| [dxsrc](https://dxsrc.org/) | 241 | 241<br>(0%) | 241<br>(0%) | ***241<br>(–0.2%)*** | 241<br>(0%) | n/a | 241<br>(0%) | 260<br>(+7.8%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7646 | 7178<br>(–6.1%) | ***7034<br>(–8%)*** | n/a | 7093<br>(–7.2%) | n/a | 7185<br>(–6%) | 7205<br>(–5.8%) |
| [EDRi](https://edri.org/) | 87 | 80<br>(–8.1%) | ***79<br>(–8.5%)*** | 81<br>(–6.3%) | 80<br>(–7.5%) | n/a | 81<br>(–7.1%) | 81<br>(–6.4%) |
| [EFF](https://www.eff.org/) | 54 | 48<br>(–10.8%) | ***46<br>(–13.9%)*** | 49<br>(–8.1%) | 47<br>(–12.6%) | n/a | 47<br>(–11.8%) | 48<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.6%)*** | 205<br>(–14.5%) | 200<br>(–16.6%) | n/a | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 50 | 33<br>(–33.8%) | ***33<br>(–34.1%)*** | 33<br>(–32.9%) | 33<br>(–33.9%) | n/a | 33<br>(–33.4%) | 33<br>(–33%) |
| [European Green Party](https://europeangreens.eu/) | 439 | 433<br>(–1.5%) | ***432<br>(–1.7%)*** | n/a | 432<br>(–1.7%) | n/a | 432<br>(–1.7%) | 437<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 285<br>(–4%) | ***284<br>(–4.2%)*** | n/a | 284<br>(–4.2%) | n/a | 285<br>(–3.9%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 216 | 208<br>(–3.5%) | ***197<br>(–8.6%)*** | 210<br>(–2.6%) | 201<br>(–6.9%) | n/a | 209<br>(–3.3%) | 210<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 155 | 100<br>(–35.2%) | ***90<br>(–41.9%)*** | 102<br>(–34.3%) | 92<br>(–40.2%) | n/a | 99<br>(–35.8%) | 101<br>(–34.9%) |
| [FAZ](https://www.faz.net/aktuell/) | 1493 | 1435<br>(–3.9%) | ***1415<br>(–5.2%)*** | n/a | 1432<br>(–4.1%) | n/a | 1437<br>(–3.7%) | 1441<br>(–3.5%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 936 | 803<br>(–14.2%) | ***758<br>(–19%)*** | n/a | 811<br>(–13.4%) | n/a | 817<br>(–12.8%) | 814<br>(–13%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 124 | 119<br>(–4.5%) | ***118<br>(–5.1%)*** | 120<br>(–3.3%) | 118<br>(–4.9%) | n/a | 119<br>(–4.1%) | 120<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***60<br>(–16.6%)*** | 68<br>(–5.1%) | 61<br>(–15.2%) | n/a | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 188 | 137<br>(–27.2%) | ***136<br>(–27.4%)*** | 138<br>(–26.4%) | 136<br>(–27.3%) | n/a | 137<br>(–27.2%) | 138<br>(–26.6%) |
| [Front-End Social](https://front-end.social/) | 37 | ***34<br>(–8%)*** | ***34<br>(–8%)*** | 35<br>(–4%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.2%) |
| [Gaza Genocide Center](https://www.gazagenocide.org/) | 114 | 112<br>(–1.8%) | 111<br>(–2.8%) | 113<br>(–0.9%) | ***110<br>(–3.2%)*** | n/a | 112<br>(–1.5%) | 113<br>(–1%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***11<br>(–26.9%)*** | 12<br>(–17%) | 11<br>(–26.3%) | n/a | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [GIGW](https://guidelines.india.gov.in/) | 117 | 94<br>(–19.5%) | ***93<br>(–20.2%)*** | 96<br>(–18.1%) | 94<br>(–19.6%) | n/a | 95<br>(–19%) | 95<br>(–18.4%) |
| [Ground News](https://ground.news/) | 2440 | 2399<br>(–1.7%) | ***2343<br>(–4%)*** | n/a | 2376<br>(–2.6%) | n/a | 2408<br>(–1.3%) | 2425<br>(–0.6%) |
| [heise online](https://www.heise.de/) | 892 | 871<br>(–2.4%) | ***852<br>(–4.5%)*** | n/a | 859<br>(–3.7%) | n/a | 874<br>(–2%) | 876<br>(–1.8%) |
| [Hiperderecho](https://hiperderecho.org/) | 64 | 62<br>(–3.6%) | 62<br>(–3.9%) | 63<br>(–2.7%) | ***62<br>(–4%)*** | n/a | 62<br>(–3.6%) | 62<br>(–3%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 403 | 375<br>(–7%) | ***374<br>(–7.3%)*** | n/a | 376<br>(–6.8%) | n/a | 378<br>(–6.4%) | 382<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | ***119<br>(–3%)*** | 121<br>(–1.2%) | 120<br>(–2.2%) | n/a | 119<br>(–2.7%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.2%) | 151<br>(–0.2%) | ***151<br>(–0.2%)*** | 151<br>(–0.2%) | n/a | 151<br>(–0.2%) | 158<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 279 | 236<br>(–15.3%) | ***232<br>(–16.7%)*** | 241<br>(–13.7%) | 234<br>(–16.2%) | n/a | 237<br>(–14.8%) | 240<br>(–13.9%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.4%) | ***32<br>(–61.7%)*** | 36<br>(–57.2%) | 33<br>(–61%) | n/a | 34<br>(–59.4%) | 35<br>(–58.4%) |
| [Igalia](https://www.igalia.com/) | 50 | 40<br>(–20.7%) | ***39<br>(–21.4%)*** | 40<br>(–19.8%) | 39<br>(–21.2%) | n/a | 40<br>(–20.7%) | 40<br>(–20.3%) |
| [iLaw](https://www.ilaw.or.th/) | 410 | 386<br>(–5.9%) | ***380<br>(–7.4%)*** | n/a | 385<br>(–6%) | n/a | 385<br>(–6%) | 390<br>(–4.8%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2622 | 2611<br>(–0.4%) | ***2608<br>(–0.5%)*** | n/a | 2609<br>(–0.5%) | n/a | 2615<br>(–0.3%) | 2615<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 665 | 639<br>(–3.9%) | ***634<br>(–4.6%)*** | n/a | 636<br>(–4.3%) | n/a | 639<br>(–3.9%) | 643<br>(–3.4%) |
| [inkyfada](https://inkyfada.com/fr/) | 294 | 257<br>(–12.6%) | ***239<br>(–18.6%)*** | n/a | 255<br>(–13.1%) | n/a | 260<br>(–11.5%) | 262<br>(–10.9%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 138<br>(–8.3%) | ***138<br>(–8.8%)*** | 143<br>(–5%) | 139<br>(–7.6%) | n/a | 140<br>(–7.1%) | 143<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 138 | 79<br>(–43%) | ***76<br>(–44.7%)*** | 82<br>(–40.5%) | 78<br>(–43.3%) | n/a | 79<br>(–42.9%) | 81<br>(–41.2%) |
| [ITWeb](https://www.itweb.co.za/) | 322 | 296<br>(–8%) | ***276<br>(–14.1%)*** | n/a | 282<br>(–12.4%) | n/a | 301<br>(–6.5%) | 301<br>(–6.5%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 360<br>(–12.9%) | ***357<br>(–13.8%)*** | n/a | 357<br>(–13.7%) | n/a | 361<br>(–12.9%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 121 | 117<br>(–2.8%) | ***116<br>(–4.2%)*** | 119<br>(–1.5%) | 116<br>(–4.1%) | n/a | 117<br>(–2.8%) | 118<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | ***50<br>(–1.9%)*** | 51<br>(–0.8%) | 51<br>(–1.6%) | n/a | 51<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 273 | 266<br>(–2.4%) | 265<br>(–2.9%) | 267<br>(–2.1%) | 265<br>(–2.8%) | n/a | 266<br>(–2.5%) | ***255<br>(–6.5%)*** |
| [KICTANet](https://www.kictanet.or.ke/) | 1009 | 985<br>(–2.4%) | ***983<br>(–2.6%)*** | n/a | 985<br>(–2.4%) | n/a | 986<br>(–2.3%) | 986<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 202 | 185<br>(–8.5%) | ***178<br>(–11.6%)*** | 190<br>(–5.9%) | 182<br>(–9.7%) | n/a | 185<br>(–8.1%) | 189<br>(–6.1%) |
| [KoRo](https://www.koro.com/) | 1097 | 1050<br>(–4.3%) | ***1041<br>(–5.1%)*** | n/a | 1050<br>(–4.3%) | n/a | 1059<br>(–3.4%) | 1071<br>(–2.4%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 86 | 78<br>(–9.3%) | 75<br>(–12.7%) | 79<br>(–7.5%) | ***75<br>(–12.9%)*** | n/a | 78<br>(–8.4%) | 78<br>(–8.8%) |
| [Ladybird](https://ladybird.org/) | 39 | 36<br>(–6.1%) | ***36<br>(–6.7%)*** | 37<br>(–5.4%) | 36<br>(–6.2%) | n/a | 36<br>(–5.8%) | 37<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 650 | 637<br>(–1.9%) | 627<br>(–3.6%) | n/a | ***623<br>(–4.1%)*** | n/a | 639<br>(–1.7%) | 641<br>(–1.4%) |
| [Legal Resources Centre](https://lrc.org.za/) | 263 | 260<br>(–1.3%) | ***250<br>(–5%)*** | 261<br>(–0.8%) | 251<br>(–4.5%) | n/a | 260<br>(–1.2%) | 261<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 12<br>(–30.6%) | ***12<br>(–31.4%)*** | 12<br>(–27%) | 12<br>(–30.2%) | n/a | 12<br>(–30.1%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 173 | 150<br>(–13.5%) | ***91<br>(–47.2%)*** | 152<br>(–12.5%) | 146<br>(–16%) | n/a | 150<br>(–13.4%) | 151<br>(–13.2%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 34<br>(–8%) | ***34<br>(–8%)*** | 35<br>(–4.1%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 120 | 70<br>(–41.4%) | ***69<br>(–42%)*** | 73<br>(–38.9%) | 71<br>(–40.5%) | n/a | 70<br>(–41.3%) | 73<br>(–39.3%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 347 | 300<br>(–13.4%) | ***294<br>(–15.1%)*** | n/a | 298<br>(–14.1%) | n/a | 305<br>(–12.1%) | 305<br>(–12.1%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 339 | 308<br>(–9.1%) | ***301<br>(–11%)*** | n/a | 305<br>(–10%) | n/a | 309<br>(–8.9%) | 315<br>(–7.1%) |
| [Meduza](https://meduza.io/en) | 129 | 127<br>(–1.3%) | ***126<br>(–1.7%)*** | 127<br>(–0.9%) | 127<br>(–1.4%) | n/a | 127<br>(–1.1%) | 127<br>(–1%) |
| [Mistral AI](https://mistral.ai/) | 321 | 307<br>(–4.4%) | ***253<br>(–21%)*** | n/a | 263<br>(–18%) | n/a | 311<br>(–2.9%) | 318<br>(–0.9%) |
| [Mondoweiss](https://mondoweiss.net/) | 125 | 112<br>(–10.2%) | ***109<br>(–12.6%)*** | 113<br>(–9.5%) | 109<br>(–12.4%) | n/a | 112<br>(–10.2%) | 113<br>(–9.4%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 36<br>(–24.2%) | ***35<br>(–25.9%)*** | 37<br>(–22.1%) | 35<br>(–25.8%) | n/a | 35<br>(–25.5%) | 37<br>(–22.8%) |
| [netzpolitik.org](https://netzpolitik.org/) | 346 | 321<br>(–7.2%) | 320<br>(–7.4%) | n/a | ***320<br>(–7.6%)*** | n/a | 322<br>(–7%) | 323<br>(–6.5%) |
| [Nextcloud](https://nextcloud.com/) | 238 | 213<br>(–10.6%) | ***208<br>(–12.7%)*** | 218<br>(–8.3%) | 210<br>(–12%) | n/a | 214<br>(–10.1%) | 215<br>(–9.8%) |
| [Nikkei](https://www.nikkei.com/) | 671 | 626<br>(–6.6%) | ***608<br>(–9.3%)*** | n/a | 623<br>(–7.1%) | n/a | 626<br>(–6.6%) | 662<br>(–1.4%) |
| [noyb](https://noyb.eu/en) | 47 | 35<br>(–25.1%) | ***35<br>(–26.1%)*** | 36<br>(–23.4%) | 35<br>(–25.8%) | n/a | 35<br>(–25%) | 36<br>(–23.6%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 125 | 120<br>(–3.7%) | 120<br>(–4.3%) | 121<br>(–2.8%) | ***118<br>(–5.3%)*** | n/a | 120<br>(–3.6%) | 121<br>(–2.8%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 364 | 361<br>(–0.9%) | ***359<br>(–1.5%)*** | n/a | 359<br>(–1.4%) | n/a | 361<br>(–0.8%) | 362<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 103<br>(–5.9%) | ***97<br>(–11.5%)*** | 104<br>(–5.1%) | 97<br>(–11.2%) | n/a | 103<br>(–5.6%) | 104<br>(–5.2%) |
| [OpenMedia](https://openmedia.org/) | 64 | 55<br>(–13.6%) | ***53<br>(–16.9%)*** | 56<br>(–12.3%) | 55<br>(–13.6%) | n/a | 56<br>(–13.1%) | 56<br>(–12.5%) |
| [Opera](https://www.opera.com/) | 193 | 143<br>(–26.2%) | ***141<br>(–27.1%)*** | 144<br>(–25.3%) | 142<br>(–26.3%) | n/a | 143<br>(–25.9%) | 143<br>(–25.9%) |
| [OSCE](https://www.osce.org/) | 179 | 147<br>(–17.8%) | ***146<br>(–18.4%)*** | 151<br>(–15.7%) | 148<br>(–17%) | n/a | 149<br>(–16.7%) | 151<br>(–15.6%) |
| [OZeWAI](https://ozewai.org/) | 148 | 143<br>(–3%) | ***142<br>(–3.6%)*** | 144<br>(–2.1%) | 142<br>(–3.5%) | n/a | 143<br>(–3%) | 144<br>(–2.1%) |
| [Página 12](https://www.pagina12.com.ar/) | 924 | 926<br>(+0.2%) | ***911<br>(–1.5%)*** | n/a | 911<br>(–1.4%) | n/a | 916<br>(–0.9%) | 918<br>(–0.6%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 414 | 349<br>(–15.5%) | ***340<br>(–17.9%)*** | n/a | 344<br>(–16.9%) | n/a | 350<br>(–15.3%) | 389<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 169 | 161<br>(–5%) | ***157<br>(–7.1%)*** | 165<br>(–2.6%) | 158<br>(–6.8%) | n/a | 161<br>(–5%) | 165<br>(–2.4%) |
| [Piccalilli](https://piccalil.li/) | 83 | 79<br>(–4.6%) | ***79<br>(–4.7%)*** | 81<br>(–2.4%) | 79<br>(–4.4%) | n/a | 79<br>(–4%) | 81<br>(–2.5%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–27.7%) | ***59<br>(–29.6%)*** | 63<br>(–24.7%) | 61<br>(–27%) | n/a | 62<br>(–25.3%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 437 | 402<br>(–8%) | 397<br>(–9%) | n/a | ***393<br>(–10%)*** | n/a | 404<br>(–7.5%) | 428<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 259 | 167<br>(–35.6%) | ***73<br>(–71.7%)*** | 168<br>(–35.1%) | 166<br>(–36%) | n/a | 167<br>(–35.5%) | 167<br>(–35.4%) |
| [Qiita](https://qiita.com/) | 430 | 417<br>(–2.9%) | ***417<br>(–3%)*** | n/a | 417<br>(–2.9%) | n/a | 419<br>(–2.5%) | 422<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | ***28<br>(–25.3%)*** | 32<br>(–13.5%) | 31<br>(–16.8%) | n/a | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 127 | 125<br>(–1.7%) | ***125<br>(–1.8%)*** | 126<br>(–1%) | 125<br>(–1.3%) | n/a | 125<br>(–1.2%) | 125<br>(–1.1%) |
| [R3D](https://r3d.mx/) | 311 | 306<br>(–1.4%) | 306<br>(–1.6%) | n/a | ***306<br>(–1.6%)*** | n/a | 306<br>(–1.4%) | 307<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 789 | 744<br>(–5.6%) | ***737<br>(–6.5%)*** | n/a | 749<br>(–5%) | n/a | 753<br>(–4.6%) | 761<br>(–3.6%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 69<br>(–2.3%) | ***67<br>(–6%)*** | 69<br>(–2%) | 67<br>(–5.3%) | n/a | 69<br>(–2.2%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 115 | 104<br>(–9.3%) | ***104<br>(–9.9%)*** | 107<br>(–7.1%) | 104<br>(–9.6%) | n/a | 104<br>(–9.3%) | 107<br>(–7.3%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 170<br>(–7.4%) | ***168<br>(–8.3%)*** | 174<br>(–4.9%) | 170<br>(–7.4%) | n/a | 171<br>(–6.7%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32.1%) | ***84<br>(–37.2%)*** | 93<br>(–30.6%) | 84<br>(–37.2%) | n/a | 91<br>(–32.1%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 813 | 784<br>(–3.5%) | ***778<br>(–4.3%)*** | n/a | 784<br>(–3.6%) | n/a | 786<br>(–3.3%) | 791<br>(–2.6%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.8%) | ***30<br>(–10.9%)*** | 32<br>(–7.3%) | 30<br>(–10.7%) | n/a | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 21 | 18<br>(–13.3%) | ***18<br>(–14.6%)*** | 19<br>(–10.9%) | 18<br>(–14.5%) | n/a | 18<br>(–13.4%) | 19<br>(–11.3%) |
| [SFLC.in](https://sflc.in/) | 215 | 210<br>(–2.3%) | ***207<br>(–3.4%)*** | 212<br>(–1.2%) | 209<br>(–2.8%) | n/a | 211<br>(–1.7%) | 212<br>(–1.1%) |
| [SitePoint](https://www.sitepoint.com/) | 223 | 219<br>(–1.9%) | ***217<br>(–2.9%)*** | 221<br>(–0.7%) | 219<br>(–2%) | n/a | 221<br>(–1%) | 221<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 317 | 315<br>(–0.3%) | ***315<br>(–0.5%)*** | n/a | 315<br>(–0.3%) | n/a | 315<br>(–0.3%) | 317<br>(0%) |
| [SMEX](https://smex.org/) | 187 | 183<br>(–2.1%) | ***177<br>(–5.2%)*** | 184<br>(–1.5%) | 177<br>(–5.1%) | n/a | 183<br>(–2%) | 184<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 363 | 353<br>(–2.6%) | ***351<br>(–3.2%)*** | n/a | 353<br>(–2.6%) | n/a | 355<br>(–2.2%) | 357<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 61 | 43<br>(–28.7%) | ***42<br>(–30.6%)*** | 44<br>(–27.4%) | 43<br>(–29.7%) | n/a | 44<br>(–28.3%) | 44<br>(–27.5%) |
| [TAZ](https://taz.de/) | 383 | 356<br>(–6.9%) | ***334<br>(–12.7%)*** | n/a | 350<br>(–8.5%) | n/a | 356<br>(–6.9%) | 358<br>(–6.5%) |
| [TEDIC](https://www.tedic.org/) | 100 | 89<br>(–10.4%) | ***88<br>(–12.1%)*** | 90<br>(–9.3%) | 89<br>(–10.5%) | n/a | 90<br>(–10.1%) | 90<br>(–10%) |
| [TetraLogical](https://tetralogical.com/) | 92 | 85<br>(–7.7%) | ***85<br>(–8%)*** | 87<br>(–6%) | 86<br>(–6.9%) | n/a | 87<br>(–6.2%) | 87<br>(–6%) |
| [The Daily Star](https://www.thedailystar.net/) | 273 | 218<br>(–20.2%) | ***216<br>(–21%)*** | 222<br>(–18.7%) | 218<br>(–20.1%) | n/a | 219<br>(–19.8%) | 220<br>(–19.4%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 364 | 355<br>(–2.5%) | ***350<br>(–4%)*** | n/a | 352<br>(–3.3%) | n/a | 356<br>(–2.3%) | 360<br>(–1.1%) |
| [The Left](https://left.eu/) | 181 | 159<br>(–12.1%) | ***155<br>(–14.4%)*** | 167<br>(–7.3%) | 157<br>(–13.3%) | n/a | 159<br>(–11.8%) | 167<br>(–7.4%) |
| [The Register](https://www.theregister.com/) | 1104 | 882<br>(–20.1%) | ***830<br>(–24.8%)*** | n/a | 850<br>(–23%) | n/a | 886<br>(–19.8%) | 887<br>(–19.7%) |
| [The Spinoff](https://thespinoff.co.nz/) | 477 | 460<br>(–3.6%) | ***439<br>(–8%)*** | n/a | 441<br>(–7.5%) | n/a | 468<br>(–2%) | 471<br>(–1.2%) |
| [Threema](https://threema.com/en) | 693 | 465<br>(–33%) | ***361<br>(–47.8%)*** | n/a | 367<br>(–47%) | n/a | 488<br>(–29.6%) | 367<br>(–47.1%) |
| [Toss Tech](https://toss.tech/) | 323 | 320<br>(–0.7%) | ***320<br>(–0.8%)*** | 321<br>(–0.5%) | 320<br>(–0.8%) | n/a | 321<br>(–0.6%) | 321<br>(–0.6%) |
| [TPGi](https://www.tpgi.com/) | 387 | 370<br>(–4.2%) | ***368<br>(–4.7%)*** | n/a | 369<br>(–4.5%) | n/a | 372<br>(–3.7%) | 377<br>(–2.4%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | ***56<br>(–5.5%)*** | 57<br>(–3.3%) | 56<br>(–5.3%) | n/a | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 79<br>(–4.2%) | 78<br>(–4.7%) | 80<br>(–2.8%) | ***78<br>(–4.8%)*** | n/a | 79<br>(–4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 265 | 247<br>(–6.7%) | ***246<br>(–7.3%)*** | 256<br>(–3.3%) | 250<br>(–5.8%) | n/a | 250<br>(–5.6%) | 256<br>(–3.5%) |
| [United Nations](https://www.un.org/en/) | 160 | 137<br>(–14.1%) | ***133<br>(–17.1%)*** | 139<br>(–12.9%) | 133<br>(–16.8%) | n/a | 137<br>(–14.3%) | 139<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 69<br>(–12.6%) | ***69<br>(–13.2%)*** | 71<br>(–10.8%) | 69<br>(–12.3%) | n/a | 70<br>(–12.1%) | 71<br>(–10.8%) |
| [W3C](https://www.w3.org/) | 49 | 40<br>(–19.5%) | ***40<br>(–19.8%)*** | 41<br>(–18%) | 40<br>(–19.3%) | n/a | 40<br>(–19.3%) | 41<br>(–17.9%) |
| [Who Funds My Rep](https://whofundsmyrep.com/) | 34 | 30<br>(–11.3%) | ***30<br>(–11.6%)*** | 31<br>(–9.7%) | 30<br>(–11.3%) | n/a | 30<br>(–11.2%) | 30<br>(–11.3%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 234 | 222<br>(–4.9%) | ***221<br>(–5.3%)*** | 225<br>(–3.6%) | 222<br>(–4.8%) | n/a | 223<br>(–4.5%) | 225<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 252 | 237<br>(–6%) | ***233<br>(–7.4%)*** | 241<br>(–4.6%) | 234<br>(–7.3%) | n/a | 237<br>(–6%) | 241<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 231 | 210<br>(–9%) | ***209<br>(–9.7%)*** | 214<br>(–7.3%) | 210<br>(–9.2%) | n/a | 212<br>(–8.4%) | 214<br>(–7.2%) |
| [Yle](https://yle.fi/) | 507 | 502<br>(–1%) | ***476<br>(–6.1%)*** | n/a | 480<br>(–5.3%) | n/a | 502<br>(–1%) | 502<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 343 | 339<br>(–1%) | ***330<br>(–3.6%)*** | n/a | 336<br>(–2%) | n/a | 341<br>(–0.6%) | 341<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 79 | 54<br>(–31.6%) | ***53<br>(–32.5%)*** | 57<br>(–28.3%) | 56<br>(–29.8%) | n/a | 56<br>(–28.8%) | 57<br>(–28.3%) |
| [稀土掘金](https://juejin.cn/) | 76 | 72<br>(–4.7%) | ***71<br>(–6.9%)*** | 73<br>(–3.3%) | 73<br>(–4.2%) | n/a | 73<br>(–3.9%) | 73<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 147/147 | 147/147 | 102/147 | 147/147 | n/a | 147/147 | 147/147 |
| **Average processing time** |  | 20 ms | 15 ms | 259 ms<br>(estimate) | 53 ms | n/a | ***3.9 ms*** | 86 ms |
| **Median processing time** |  | 10 ms | 7.4 ms | 156 ms<br>(estimate) | 24 ms | n/a | ***1.9 ms*** | 30 ms |
| **Average result (KB)** | 331 | 307<br>(–7.4%) | ***299<br>(–9.7%)*** | 322<br>(–2.7%) | 303<br>(–8.5%) | n/a | 308<br>(–7%) | 311<br>(–6.2%) |

## 2. Maximum Minification Compared

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 81<br>(–23.2%) | ***78<br>(–25.8%)*** | 84<br>(–19.6%) | 79<br>(–24.9%) | 82<br>(–21.7%) | 81<br>(–23.2%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 67 | 60<br>(–10.7%) | 43<br>(–35.5%) | 60<br>(–9.6%) | ***41<br>(–38.7%)*** | 60<br>(–9.9%) | 59<br>(–11.1%) | 62<br>(–6.9%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–18%) | 108<br>(–20.9%) | 113<br>(–17%) | ***108<br>(–21.2%)*** | 112<br>(–17.7%) | 112<br>(–17.7%) | 113<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.1%) | ***49<br>(–21.3%)*** | 50<br>(–19.1%) | 49<br>(–21.1%) | 50<br>(–20.1%) | 50<br>(–20%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 479 | 423<br>(–11.8%) | 411<br>(–14.3%) | n/a | ***407<br>(–15.2%)*** | 426<br>(–11.2%) | 427<br>(–11%) | 472<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 49<br>(–45.3%) | 42<br>(–53.7%) | 49<br>(–45.7%) | ***40<br>(–55.6%)*** | 47<br>(–47.2%) | 51<br>(–43.1%) | 64<br>(–29.1%) |
| [Alianza Contra la Corrupción](https://alianzacontracorrupcion.es/) | 14 | 9<br>(–36.2%) | ***9<br>(–36.4%)*** | 10<br>(–31.7%) | 9<br>(–36.2%) | 9<br>(–35.6%) | 11<br>(–20.7%) | 13<br>(–7.9%) |
| [Amnesty International](https://www.amnesty.org/en/) | 119 | 107<br>(–9.8%) | 68<br>(–42.9%) | 109<br>(–8.4%) | ***68<br>(–43.3%)*** | 108<br>(–9.6%) | 108<br>(–9.3%) | 117<br>(–1.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 188 | 151<br>(–19.5%) | 118<br>(–37.5%) | 152<br>(–19.2%) | ***114<br>(–39.2%)*** | n/a | 154<br>(–18.1%) | 166<br>(–11.7%) |
| [Anti Corruption](https://info.anti-corruption.org/) | 246 | 222<br>(–9.8%) | ***152<br>(–38.4%)*** | 231<br>(–6.3%) | 155<br>(–37%) | 226<br>(–8.3%) | 225<br>(–8.7%) | 236<br>(–4%) |
| [Archive Genocide](https://archivegenocide.com/) | 23 | 20<br>(–13.7%) | ***18<br>(–21.7%)*** | 20<br>(–13%) | 18<br>(–21.7%) | 20<br>(–13.6%) | 20<br>(–14.1%) | 20<br>(–12.4%) |
| [Association for Progressive Communications](https://www.apc.org/) | 52 | 44<br>(–15.3%) | ***42<br>(–18.4%)*** | 45<br>(–13.3%) | 43<br>(–17.3%) | 44<br>(–14.1%) | 44<br>(–14.4%) | 45<br>(–13.8%) |
| [BBC](https://www.bbc.co.uk/) | 768 | 716<br>(–6.8%) | ***703<br>(–8.4%)*** | n/a | 708<br>(–7.8%) | 732<br>(–4.7%) | 717<br>(–6.6%) | 762<br>(–0.8%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 103 | 85<br>(–17.3%) | ***67<br>(–34.8%)*** | 87<br>(–15.2%) | 69<br>(–33.3%) | 84<br>(–18.4%) | 85<br>(–17.3%) | 88<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.6%) | ***32<br>(–10.4%)*** | 35<br>(–2.6%) | 32<br>(–9.6%) | 34<br>(–6.1%) | 33<br>(–9.4%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 273 | 256<br>(–6.2%) | ***202<br>(–25.8%)*** | 269<br>(–1.3%) | 205<br>(–24.6%) | 256<br>(–6.2%) | 258<br>(–5.3%) | 269<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 53<br>(–24.9%) | ***53<br>(–25.7%)*** | 55<br>(–21.9%) | 53<br>(–25.7%) | 53<br>(–24.8%) | 54<br>(–24.4%) | 55<br>(–21.9%) |
| [CERN](https://home.cern/) | 355 | 325<br>(–8.4%) | 281<br>(–20.7%) | n/a | ***272<br>(–23.3%)*** | 331<br>(–6.8%) | 326<br>(–8.1%) | 343<br>(–3.4%) |
| [Citizen Lab](https://citizenlab.ca/) | 134 | 123<br>(–7.7%) | 89<br>(–33.4%) | 125<br>(–6.2%) | ***89<br>(–33.5%)*** | 123<br>(–8%) | 124<br>(–7.2%) | 127<br>(–4.6%) |
| [Codeberg](https://codeberg.org/) | 34 | 30<br>(–9.7%) | 28<br>(–18.1%) | 31<br>(–9.3%) | ***28<br>(–18.4%)*** | 30<br>(–10.3%) | 30<br>(–9.9%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 103<br>(–16%) | ***81<br>(–34.4%)*** | 109<br>(–11.8%) | 83<br>(–32.6%) | 105<br>(–14.6%) | 105<br>(–14.6%) | 116<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 321 | 294<br>(–8.5%) | ***264<br>(–17.7%)*** | n/a | 265<br>(–17.6%) | 295<br>(–8.2%) | 295<br>(–8.3%) | 301<br>(–6.3%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 107<br>(–5.2%) | ***85<br>(–25.2%)*** | 112<br>(–1.1%) | 85<br>(–24.8%) | 106<br>(–6.3%) | 108<br>(–4.4%) | 112<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 114 | 98<br>(–14.1%) | 69<br>(–39.4%) | 101<br>(–11.6%) | ***69<br>(–39.5%)*** | 97<br>(–14.7%) | 99<br>(–12.6%) | 103<br>(–9.6%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 278 | 216<br>(–22.4%) | ***178<br>(–36.2%)*** | 266<br>(–4.6%) | 178<br>(–36%) | 216<br>(–22.3%) | 218<br>(–21.8%) | 270<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–30.4%) | 15<br>(–32.5%) | 16<br>(–29%) | ***15<br>(–32.8%)*** | 16<br>(–30.7%) | 16<br>(–30.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 254 | 174<br>(–31.6%) | ***133<br>(–47.7%)*** | n/a | 134<br>(–47.3%) | n/a | 175<br>(–31%) | 183<br>(–27.9%) |
| [DLR](https://www.dlr.de/) | 551 | 515<br>(–6.5%) | 508<br>(–7.9%) | n/a | ***503<br>(–8.7%)*** | 508<br>(–7.8%) | 509<br>(–7.5%) | 548<br>(–0.5%) |
| [Doctors Against Genocide](https://doctorsagainstgenocide.org/) | 1 | <1 | <1 | <1 | <1 | <1 | <1 | <1 |
| [Documenting Genocide](https://documentinggenocide.com/) | 4 | 3<br>(–12.1%) | ***3<br>(–12.8%)*** | 3<br>(–9.8%) | 3<br>(–12.6%) | 3<br>(–11.9%) | 3<br>(–11.4%) | 3<br>(–9.8%) |
| [dxsrc](https://dxsrc.org/) | 241 | 241<br>(0%) | ***234<br>(–3.1%)*** | 241<br>(–0.2%) | 234<br>(–3.1%) | 241<br>(0%) | 241<br>(0%) | 260<br>(+7.8%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7646 | 7178<br>(–6.1%) | ***7033<br>(–8%)*** | n/a | 7092<br>(–7.2%) | 7153<br>(–6.4%) | 7185<br>(–6%) | 7205<br>(–5.8%) |
| [EDRi](https://edri.org/) | 87 | 77<br>(–11.7%) | ***56<br>(–35.3%)*** | 79<br>(–9.1%) | 57<br>(–34.4%) | 77<br>(–11.1%) | 78<br>(–10.5%) | 81<br>(–6.4%) |
| [EFF](https://www.eff.org/) | 54 | 46<br>(–13.6%) | ***43<br>(–20.1%)*** | 48<br>(–10.5%) | 44<br>(–18.7%) | 46<br>(–13.8%) | 47<br>(–12.7%) | 48<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.6%)*** | 205<br>(–14.5%) | 200<br>(–16.6%) | 200<br>(–16.6%) | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 50 | 33<br>(–33.9%) | ***31<br>(–38%)*** | 33<br>(–32.9%) | 31<br>(–37.8%) | 33<br>(–33.8%) | 33<br>(–33.4%) | 33<br>(–33%) |
| [European Green Party](https://europeangreens.eu/) | 439 | 428<br>(–2.7%) | 106<br>(–76%) | n/a | ***104<br>(–76.4%)*** | 431<br>(–1.9%) | 427<br>(–2.8%) | 437<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 282<br>(–5.1%) | 243<br>(–18%) | n/a | ***240<br>(–19.1%)*** | 279<br>(–6.1%) | 282<br>(–4.8%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 216 | 200<br>(–7.6%) | ***146<br>(–32.6%)*** | 205<br>(–5.2%) | 146<br>(–32.3%) | 202<br>(–6.3%) | 200<br>(–7.2%) | 210<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 155 | 96<br>(–37.8%) | ***85<br>(–45%)*** | n/a | 87<br>(–43.5%) | 96<br>(–38.1%) | 96<br>(–37.9%) | 101<br>(–34.9%) |
| [FAZ](https://www.faz.net/aktuell/) | 1493 | 1370<br>(–8.3%) | 1263<br>(–15.4%) | n/a | ***1254<br>(–16%)*** | n/a | 1434<br>(–3.9%) | 1441<br>(–3.5%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 936 | 795<br>(–15.1%) | ***680<br>(–27.4%)*** | n/a | 719<br>(–23.3%) | 781<br>(–16.6%) | 814<br>(–13.1%) | 814<br>(–13%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 124 | 114<br>(–8.4%) | 71<br>(–42.9%) | 117<br>(–5.9%) | ***69<br>(–44%)*** | 115<br>(–7.2%) | 115<br>(–7.2%) | 120<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***58<br>(–19.4%)*** | 68<br>(–5.1%) | 59<br>(–18%) | 65<br>(–9.4%) | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 188 | 130<br>(–30.8%) | ***56<br>(–70%)*** | 132<br>(–29.6%) | 56<br>(–69.9%) | 131<br>(–30%) | 130<br>(–30.6%) | 138<br>(–26.6%) |
| [Front-End Social](https://front-end.social/) | 37 | 33<br>(–9.2%) | ***33<br>(–9.7%)*** | 35<br>(–4.4%) | 33<br>(–9.6%) | 35<br>(–5.5%) | 34<br>(–8.3%) | 35<br>(–4.2%) |
| [Gaza Genocide Center](https://www.gazagenocide.org/) | 114 | 105<br>(–7.5%) | 104<br>(–8.4%) | 107<br>(–6.3%) | ***104<br>(–8.9%)*** | 105<br>(–7.5%) | 105<br>(–7.2%) | 113<br>(–1%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***10<br>(–30.9%)*** | 12<br>(–18.1%) | 10<br>(–30.4%) | 12<br>(–19.2%) | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [GIGW](https://guidelines.india.gov.in/) | 117 | 85<br>(–27%) | 61<br>(–47.9%) | 88<br>(–24.8%) | ***61<br>(–48.1%)*** | 86<br>(–26.7%) | 87<br>(–25.5%) | 95<br>(–18.4%) |
| [Ground News](https://ground.news/) | 2440 | 2289<br>(–6.2%) | ***2197<br>(–10%)*** | n/a | 2226<br>(–8.8%) | 2301<br>(–5.7%) | 2293<br>(–6%) | 2425<br>(–0.6%) |
| [heise online](https://www.heise.de/) | 892 | 870<br>(–2.5%) | ***847<br>(–5%)*** | n/a | 854<br>(–4.2%) | 854<br>(–4.2%) | 873<br>(–2.2%) | 876<br>(–1.8%) |
| [Hiperderecho](https://hiperderecho.org/) | 64 | 57<br>(–11.5%) | 34<br>(–47.7%) | 59<br>(–7.7%) | ***33<br>(–48.2%)*** | 59<br>(–8.7%) | 57<br>(–10.7%) | 62<br>(–3%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 403 | 369<br>(–8.5%) | ***316<br>(–21.7%)*** | n/a | 317<br>(–21.3%) | 370<br>(–8.2%) | 373<br>(–7.5%) | 382<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | ***119<br>(–3.4%)*** | 121<br>(–1.3%) | 120<br>(–2.5%) | 121<br>(–1.6%) | 119<br>(–2.8%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.3%) | ***151<br>(–0.4%)*** | 151<br>(–0.3%) | 151<br>(–0.4%) | 151<br>(–0.3%) | 151<br>(–0.2%) | 158<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 279 | 233<br>(–16.4%) | ***221<br>(–20.7%)*** | 240<br>(–14.1%) | 222<br>(–20.2%) | 234<br>(–16%) | 236<br>(–15.2%) | 240<br>(–13.9%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.6%) | ***31<br>(–62.5%)*** | 35<br>(–58.1%) | 32<br>(–61.8%) | 33<br>(–60%) | 34<br>(–59.5%) | 35<br>(–58.4%) |
| [Igalia](https://www.igalia.com/) | 50 | 39<br>(–22.8%) | 38<br>(–24.6%) | 39<br>(–21.5%) | ***37<br>(–24.9%)*** | 38<br>(–23.4%) | 39<br>(–22.5%) | 40<br>(–20.3%) |
| [iLaw](https://www.ilaw.or.th/) | 410 | 353<br>(–13.9%) | ***288<br>(–29.7%)*** | n/a | 301<br>(–26.5%) | 351<br>(–14.4%) | 354<br>(–13.6%) | 390<br>(–4.8%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2622 | 2602<br>(–0.7%) | 448<br>(–82.9%) | n/a | ***442<br>(–83.1%)*** | 2604<br>(–0.7%) | 2605<br>(–0.6%) | 2615<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 665 | 637<br>(–4.2%) | 571<br>(–14.1%) | n/a | ***478<br>(–28.2%)*** | 638<br>(–4%) | 637<br>(–4.1%) | 643<br>(–3.4%) |
| [inkyfada](https://inkyfada.com/fr/) | 294 | 242<br>(–17.7%) | ***176<br>(–40.2%)*** | n/a | 185<br>(–37.1%) | 240<br>(–18.3%) | 246<br>(–16.2%) | 262<br>(–10.9%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 135<br>(–10.2%) | ***118<br>(–21.6%)*** | 142<br>(–6%) | 119<br>(–21%) | 136<br>(–10%) | 137<br>(–8.9%) | 143<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 138 | 78<br>(–43.3%) | ***74<br>(–46.2%)*** | 82<br>(–40.9%) | 76<br>(–45%) | 80<br>(–42.1%) | 79<br>(–43.1%) | 81<br>(–41.2%) |
| [ITWeb](https://www.itweb.co.za/) | 322 | 291<br>(–9.5%) | 167<br>(–48.1%) | n/a | ***166<br>(–48.4%)*** | 296<br>(–7.8%) | 295<br>(–8.1%) | 301<br>(–6.5%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 342<br>(–17.3%) | 176<br>(–57.4%) | n/a | ***169<br>(–59.2%)*** | 347<br>(–16.3%) | 342<br>(–17.3%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 121 | 112<br>(–7.7%) | ***101<br>(–16.3%)*** | 113<br>(–6.5%) | 105<br>(–13.5%) | 110<br>(–9%) | 115<br>(–5.2%) | 118<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | 44<br>(–14.4%) | 51<br>(–0.8%) | ***44<br>(–14.5%)*** | 51<br>(–0.6%) | 51<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 273 | 244<br>(–10.7%) | 240<br>(–12.1%) | 261<br>(–4.3%) | ***239<br>(–12.6%)*** | 246<br>(–9.8%) | 256<br>(–6.3%) | 255<br>(–6.5%) |
| [KICTANet](https://www.kictanet.or.ke/) | 1009 | 960<br>(–4.9%) | 930<br>(–7.9%) | n/a | ***918<br>(–9%)*** | 963<br>(–4.6%) | 959<br>(–5%) | 986<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 202 | 164<br>(–18.9%) | ***132<br>(–34.5%)*** | 184<br>(–9.1%) | 134<br>(–33.5%) | 174<br>(–13.6%) | 166<br>(–17.8%) | 189<br>(–6.1%) |
| [KoRo](https://www.koro.com/) | 1097 | 1046<br>(–4.6%) | ***1036<br>(–5.6%)*** | n/a | 1039<br>(–5.3%) | 1058<br>(–3.5%) | 1055<br>(–3.8%) | 1071<br>(–2.4%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 86 | 73<br>(–14.4%) | 27<br>(–68.9%) | 42<br>(–50.8%) | ***25<br>(–70.6%)*** | 70<br>(–17.9%) | 74<br>(–13.2%) | 78<br>(–8.8%) |
| [Ladybird](https://ladybird.org/) | 39 | 36<br>(–6.4%) | 35<br>(–9.2%) | 36<br>(–6%) | ***35<br>(–9.7%)*** | 36<br>(–6.6%) | 36<br>(–6.3%) | 37<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 650 | 619<br>(–4.8%) | 599<br>(–7.8%) | n/a | ***595<br>(–8.4%)*** | 621<br>(–4.5%) | 620<br>(–4.6%) | 641<br>(–1.4%) |
| [Legal Resources Centre](https://lrc.org.za/) | 263 | 255<br>(–3.3%) | 216<br>(–17.9%) | 259<br>(–1.7%) | ***208<br>(–20.9%)*** | 256<br>(–2.6%) | 255<br>(–3.2%) | 261<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 9<br>(–45.8%) | ***9<br>(–47.8%)*** | 10<br>(–42.7%) | 9<br>(–47.1%) | 9<br>(–45.8%) | 10<br>(–40.3%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 173 | 142<br>(–17.9%) | ***65<br>(–62.6%)*** | 146<br>(–16%) | 116<br>(–32.9%) | 142<br>(–18.2%) | 144<br>(–16.8%) | 151<br>(–13.2%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 33<br>(–9.3%) | ***33<br>(–9.8%)*** | 35<br>(–4.4%) | 33<br>(–9.7%) | 34<br>(–5.5%) | 33<br>(–8.3%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 120 | 70<br>(–41.5%) | ***68<br>(–43%)*** | 73<br>(–39%) | 69<br>(–42.5%) | 70<br>(–41.4%) | 70<br>(–41.3%) | 73<br>(–39.3%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 347 | 299<br>(–13.7%) | ***217<br>(–37.4%)*** | n/a | 219<br>(–36.9%) | 277<br>(–20.1%) | 305<br>(–12.2%) | 305<br>(–12.1%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 339 | 301<br>(–11%) | ***241<br>(–28.7%)*** | n/a | 257<br>(–24.3%) | 297<br>(–12.5%) | 303<br>(–10.4%) | 315<br>(–7.1%) |
| [Meduza](https://meduza.io/en) | 129 | 108<br>(–16%) | ***106<br>(–17.6%)*** | n/a | 106<br>(–17.4%) | 107<br>(–16.5%) | 109<br>(–15.1%) | 127<br>(–1%) |
| [Mistral AI](https://mistral.ai/) | 321 | 303<br>(–5.5%) | ***201<br>(–37.4%)*** | n/a | 207<br>(–35.4%) | 295<br>(–8%) | 309<br>(–3.7%) | 318<br>(–0.9%) |
| [Mondoweiss](https://mondoweiss.net/) | 125 | 109<br>(–12.6%) | 89<br>(–28.6%) | 111<br>(–11.3%) | ***89<br>(–28.7%)*** | 110<br>(–11.9%) | 109<br>(–12.2%) | 113<br>(–9.4%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 36<br>(–24.2%) | ***32<br>(–31.8%)*** | 37<br>(–22.1%) | 32<br>(–31.7%) | 36<br>(–25.1%) | 35<br>(–25.5%) | 37<br>(–22.8%) |
| [netzpolitik.org](https://netzpolitik.org/) | 346 | 309<br>(–10.7%) | 263<br>(–24.1%) | n/a | ***261<br>(–24.7%)*** | 315<br>(–8.9%) | 310<br>(–10.4%) | 323<br>(–6.5%) |
| [Nextcloud](https://nextcloud.com/) | 238 | 196<br>(–17.6%) | ***173<br>(–27.3%)*** | 204<br>(–14.6%) | 174<br>(–26.9%) | 197<br>(–17.3%) | 201<br>(–15.4%) | 215<br>(–9.8%) |
| [Nikkei](https://www.nikkei.com/) | 671 | 624<br>(–7%) | ***590<br>(–12%)*** | n/a | 606<br>(–9.7%) | 648<br>(–3.3%) | 626<br>(–6.7%) | 662<br>(–1.4%) |
| [noyb](https://noyb.eu/en) | 47 | 35<br>(–25.1%) | ***34<br>(–27.5%)*** | 36<br>(–23.4%) | 34<br>(–27%) | 35<br>(–25%) | 35<br>(–25%) | 36<br>(–23.6%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 125 | 115<br>(–8.3%) | 68<br>(–45.2%) | 118<br>(–5.8%) | ***65<br>(–48.2%)*** | 116<br>(–7.2%) | 115<br>(–7.6%) | 121<br>(–2.8%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 364 | 353<br>(–3.1%) | 121<br>(–66.7%) | n/a | ***117<br>(–68%)*** | 358<br>(–1.7%) | 353<br>(–2.9%) | 362<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 97<br>(–11.2%) | 60<br>(–45.5%) | 102<br>(–7.2%) | ***58<br>(–46.7%)*** | 100<br>(–8.7%) | 98<br>(–10.9%) | 104<br>(–5.2%) |
| [OpenMedia](https://openmedia.org/) | 64 | 55<br>(–13.7%) | ***52<br>(–19.2%)*** | 56<br>(–12.5%) | 54<br>(–15.8%) | 56<br>(–13.3%) | 56<br>(–13.2%) | 56<br>(–12.5%) |
| [Opera](https://www.opera.com/) | 193 | 137<br>(–28.9%) | ***89<br>(–53.8%)*** | 143<br>(–25.8%) | 91<br>(–52.9%) | 141<br>(–26.9%) | 138<br>(–28.3%) | 143<br>(–25.9%) |
| [OSCE](https://www.osce.org/) | 179 | 147<br>(–17.9%) | ***143<br>(–19.8%)*** | 150<br>(–15.9%) | 146<br>(–18.4%) | 149<br>(–16.6%) | 148<br>(–16.9%) | 151<br>(–15.6%) |
| [OZeWAI](https://ozewai.org/) | 148 | 136<br>(–7.8%) | 86<br>(–41.9%) | 141<br>(–4.7%) | ***81<br>(–45.1%)*** | 140<br>(–5.4%) | 136<br>(–7.7%) | 144<br>(–2.1%) |
| [Página 12](https://www.pagina12.com.ar/) | 924 | 884<br>(–4.4%) | 835<br>(–9.7%) | n/a | ***832<br>(–10%)*** | 868<br>(–6%) | 868<br>(–6%) | 918<br>(–0.6%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 414 | 337<br>(–18.6%) | ***294<br>(–29%)*** | n/a | 296<br>(–28.5%) | 340<br>(–17.7%) | 340<br>(–17.8%) | 389<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 169 | 142<br>(–16.3%) | ***133<br>(–21.6%)*** | 149<br>(–11.7%) | 133<br>(–21.3%) | 141<br>(–16.6%) | 145<br>(–14.4%) | 165<br>(–2.4%) |
| [Piccalilli](https://piccalil.li/) | 83 | 78<br>(–5.7%) | 68<br>(–17.7%) | 80<br>(–3%) | ***67<br>(–19%)*** | 77<br>(–6.4%) | 79<br>(–4.8%) | 81<br>(–2.5%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–28%) | ***46<br>(–44.7%)*** | 62<br>(–25%) | 48<br>(–42%) | 58<br>(–30.6%) | 62<br>(–25.6%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 437 | 391<br>(–10.5%) | 383<br>(–12.4%) | n/a | ***379<br>(–13.2%)*** | 395<br>(–9.5%) | 399<br>(–8.7%) | 428<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 259 | 165<br>(–36.3%) | ***71<br>(–72.7%)*** | 166<br>(–35.9%) | 163<br>(–37.1%) | 164<br>(–36.6%) | 166<br>(–35.9%) | 167<br>(–35.4%) |
| [Qiita](https://qiita.com/) | 430 | 410<br>(–4.6%) | ***347<br>(–19.3%)*** | n/a | 353<br>(–17.8%) | 411<br>(–4.3%) | 413<br>(–4%) | 422<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | ***21<br>(–42.5%)*** | 32<br>(–13.5%) | 22<br>(–41.7%) | 28<br>(–24.1%) | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 127 | 112<br>(–11.7%) | ***106<br>(–16.6%)*** | 125<br>(–1.1%) | 107<br>(–15.9%) | 111<br>(–12.3%) | 112<br>(–11.3%) | 125<br>(–1.1%) |
| [R3D](https://r3d.mx/) | 311 | 299<br>(–4%) | 109<br>(–64.9%) | n/a | ***108<br>(–65.2%)*** | 303<br>(–2.5%) | 299<br>(–3.9%) | 307<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 789 | 727<br>(–7.8%) | ***452<br>(–42.7%)*** | n/a | 456<br>(–42.2%) | 724<br>(–8.1%) | 736<br>(–6.7%) | 761<br>(–3.6%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 64<br>(–9.1%) | 44<br>(–37.6%) | 66<br>(–6.6%) | ***43<br>(–39.2%)*** | 66<br>(–7.4%) | 65<br>(–8.1%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 115 | 104<br>(–9.4%) | ***95<br>(–17.4%)*** | 107<br>(–7.1%) | 95<br>(–17%) | 104<br>(–9.5%) | 104<br>(–9.3%) | 107<br>(–7.3%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 164<br>(–10.3%) | 141<br>(–23%) | 171<br>(–6.6%) | ***140<br>(–23.7%)*** | 165<br>(–9.8%) | 166<br>(–9.3%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32.2%) | ***83<br>(–37.9%)*** | 93<br>(–30.7%) | 83<br>(–37.8%) | 91<br>(–32.2%) | 91<br>(–32.2%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 813 | 659<br>(–18.9%) | ***632<br>(–22.2%)*** | n/a | 632<br>(–22.2%) | 652<br>(–19.8%) | 657<br>(–19.2%) | 791<br>(–2.6%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.9%) | ***30<br>(–11.1%)*** | 32<br>(–7.3%) | 30<br>(–11%) | 31<br>(–10.3%) | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 21 | 18<br>(–14.2%) | ***17<br>(–16.4%)*** | 18<br>(–11.8%) | 18<br>(–16.3%) | 18<br>(–14.1%) | 18<br>(–14.4%) | 19<br>(–11.3%) |
| [SFLC.in](https://sflc.in/) | 215 | 204<br>(–4.8%) | ***174<br>(–18.8%)*** | 212<br>(–1.4%) | 176<br>(–18%) | 208<br>(–3.3%) | 206<br>(–4.2%) | 212<br>(–1.1%) |
| [SitePoint](https://www.sitepoint.com/) | 223 | 211<br>(–5.5%) | ***198<br>(–11%)*** | 214<br>(–4.1%) | 200<br>(–10.1%) | 209<br>(–6.2%) | 213<br>(–4.6%) | 221<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 317 | 314<br>(–0.8%) | 303<br>(–4.3%) | n/a | ***302<br>(–4.6%)*** | 316<br>(–0.2%) | 314<br>(–0.8%) | 317<br>(0%) |
| [SMEX](https://smex.org/) | 187 | 176<br>(–5.7%) | 135<br>(–27.9%) | 182<br>(–2.8%) | ***130<br>(–30.4%)*** | 178<br>(–5%) | 177<br>(–5.1%) | 184<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 363 | 332<br>(–8.5%) | 241<br>(–33.5%) | n/a | ***207<br>(–43%)*** | 344<br>(–5.2%) | 334<br>(–8%) | 357<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 61 | 43<br>(–28.8%) | ***41<br>(–32.7%)*** | 44<br>(–27.5%) | 41<br>(–31.8%) | 43<br>(–28.9%) | 43<br>(–28.5%) | 44<br>(–27.5%) |
| [TAZ](https://taz.de/) | 383 | 319<br>(–16.6%) | ***288<br>(–24.6%)*** | n/a | 314<br>(–17.9%) | 329<br>(–14.1%) | 333<br>(–13%) | 358<br>(–6.5%) |
| [TEDIC](https://www.tedic.org/) | 100 | 82<br>(–17.6%) | ***49<br>(–50.5%)*** | 84<br>(–15.9%) | 50<br>(–50%) | 83<br>(–16.6%) | 84<br>(–15.9%) | 90<br>(–10%) |
| [TetraLogical](https://tetralogical.com/) | 92 | 85<br>(–7.8%) | ***82<br>(–11.4%)*** | 87<br>(–6.1%) | 83<br>(–10.2%) | 84<br>(–9.1%) | 87<br>(–6.3%) | 87<br>(–6%) |
| [The Daily Star](https://www.thedailystar.net/) | 273 | 214<br>(–21.5%) | ***205<br>(–24.9%)*** | 220<br>(–19.5%) | 207<br>(–24.2%) | 215<br>(–21.4%) | 218<br>(–20.2%) | 220<br>(–19.4%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 364 | 336<br>(–7.7%) | ***324<br>(–11.1%)*** | n/a | 327<br>(–10.2%) | 339<br>(–6.8%) | 336<br>(–7.8%) | 360<br>(–1.1%) |
| [The Left](https://left.eu/) | 181 | 153<br>(–15.6%) | ***137<br>(–24.3%)*** | 164<br>(–9.4%) | 138<br>(–23.4%) | 155<br>(–14.4%) | 154<br>(–14.5%) | 167<br>(–7.4%) |
| [The Register](https://www.theregister.com/) | 1104 | 828<br>(–25%) | ***753<br>(–31.8%)*** | n/a | 769<br>(–30.3%) | 833<br>(–24.6%) | 842<br>(–23.8%) | 887<br>(–19.7%) |
| [The Spinoff](https://thespinoff.co.nz/) | 477 | 459<br>(–3.7%) | ***416<br>(–12.8%)*** | n/a | 430<br>(–9.9%) | 465<br>(–2.5%) | 468<br>(–2%) | 471<br>(–1.2%) |
| [Threema](https://threema.com/en) | 693 | 464<br>(–33%) | ***347<br>(–50%)*** | n/a | 349<br>(–49.7%) | 416<br>(–40%) | 384<br>(–44.7%) | 367<br>(–47.1%) |
| [Toss Tech](https://toss.tech/) | 323 | 312<br>(–3.2%) | 309<br>(–4.3%) | 313<br>(–2.9%) | ***309<br>(–4.4%)*** | 311<br>(–3.5%) | 311<br>(–3.7%) | 321<br>(–0.6%) |
| [TPGi](https://www.tpgi.com/) | 387 | 340<br>(–12%) | 315<br>(–18.6%) | n/a | ***280<br>(–27.5%)*** | 350<br>(–9.6%) | 354<br>(–8.5%) | 377<br>(–2.4%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | 55<br>(–6.1%) | 57<br>(–3.3%) | ***55<br>(–6.3%)*** | 56<br>(–4.9%) | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 78<br>(–4.6%) | 77<br>(–6.5%) | 80<br>(–3.3%) | ***76<br>(–7.3%)*** | 79<br>(–4.3%) | 79<br>(–4.4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 265 | 247<br>(–6.7%) | ***241<br>(–9%)*** | 256<br>(–3.4%) | 243<br>(–8.4%) | 247<br>(–6.9%) | 250<br>(–5.8%) | 256<br>(–3.5%) |
| [United Nations](https://www.un.org/en/) | 160 | 133<br>(–16.7%) | 88<br>(–44.9%) | 129<br>(–19.6%) | ***88<br>(–45.2%)*** | 129<br>(–19.1%) | 133<br>(–16.8%) | 139<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 67<br>(–15.3%) | ***61<br>(–23.1%)*** | 69<br>(–12.4%) | 62<br>(–22.3%) | n/a | 68<br>(–13.8%) | 71<br>(–10.8%) |
| [W3C](https://www.w3.org/) | 49 | 38<br>(–23.2%) | ***36<br>(–28.2%)*** | 39<br>(–21.9%) | 36<br>(–27.8%) | 38<br>(–23.3%) | 38<br>(–23.2%) | 41<br>(–17.9%) |
| [Who Funds My Rep](https://whofundsmyrep.com/) | 34 | 29<br>(–13.7%) | ***29<br>(–14.5%)*** | 31<br>(–10.3%) | 29<br>(–14.4%) | 29<br>(–13.7%) | 30<br>(–11.7%) | 30<br>(–11.3%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 234 | 213<br>(–8.7%) | ***165<br>(–29.5%)*** | 219<br>(–6.2%) | 168<br>(–28.1%) | 216<br>(–7.5%) | 214<br>(–8.2%) | 225<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 252 | 237<br>(–6.2%) | ***220<br>(–12.8%)*** | 240<br>(–4.8%) | 220<br>(–12.8%) | 237<br>(–5.9%) | 236<br>(–6.2%) | 241<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 231 | 187<br>(–18.9%) | ***156<br>(–32.4%)*** | 200<br>(–13.6%) | 157<br>(–32.1%) | 190<br>(–17.9%) | 198<br>(–14.4%) | 214<br>(–7.2%) |
| [Yle](https://yle.fi/) | 507 | 456<br>(–9.9%) | 413<br>(–18.6%) | n/a | ***409<br>(–19.4%)*** | 460<br>(–9.2%) | 455<br>(–10.3%) | 502<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 343 | 316<br>(–7.9%) | ***283<br>(–17.6%)*** | n/a | 288<br>(–16.1%) | 323<br>(–5.8%) | 317<br>(–7.4%) | 341<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 79 | 54<br>(–32.2%) | ***50<br>(–37%)*** | 56<br>(–28.7%) | 52<br>(–34.7%) | 54<br>(–31.8%) | 56<br>(–29%) | 57<br>(–28.3%) |
| [稀土掘金](https://juejin.cn/) | 76 | 64<br>(–15.8%) | ***58<br>(–24.1%)*** | 71<br>(–6.1%) | 58<br>(–23.1%) | 64<br>(–16.3%) | 64<br>(–15.1%) | 73<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 147/147 | 147/147 | 99/147 | 147/147 | 143/147 | 147/147 | 147/147 |
| **Average processing time** |  | 24 ms | 38 ms | 851 ms<br>(estimate) | 172 ms | ***6.1 ms*** | 6.7 ms | 88 ms |
| **Median processing time** |  | 13 ms | 20 ms | 677 ms<br>(estimate) | 83 ms | ***3.8 ms*** | ***3.7 ms*** | 30 ms |
| **Average result (KB)** | 331 | 298<br>(–10.1%) | ***249<br>(–24.7%)*** | 321<br>(–3%) | 251<br>(–24.3%) | 300<br>(–9.5%) | 299<br>(–9.6%) | 311<br>(–6.2%) |

Benchmarks last updated: Dec 19, 2026 (Node.js 26.15.1, macOS 27.2.1, Apple M4)
<!-- End auto-generated -->

## Notes

* Bugs: Minification bugs are generally tolerated, even if they slightly advantage a minifier. They’re usually not dealt with specifically unless they’re a _major_ advantage, or it’s relevant to explain the configuration or results of a minifier.
* Minifiers:
  - @swc/html and HTML Minifier Terser run without their most aggressive whitespace options (`collapseWhitespaces: 'all'` and `collapseInlineTagWhitespace`, respectively), as these remove whitespace between inline elements, fusing words (e.g., “and <a>videos</a> and” becomes “andvideosand”). (HTML Minifier’s `collapseInlineTagWhitespace` is enabled, as it doesn’t have this issue.)
  - HTML Minifier, HTML Minifier Terser, and htmlnano offer to remove empty elements (`removeEmptyElements`). The option is enabled for HTML Minifier and htmlnano, but not for HTML Minifier Terser, where it also removes custom elements and elements with IDs. This can break pages, and would give HTML Minifier Terser a significant unfair advantage, reducing its output by about five additional percentage points. Otherwise, HTML Minifier Terser’s options are enabled even when they contain bugs that benefit its results (for example, with whitespace around newer inline elements, unquoted attribute values, or modern CSS; last confirmed Dec 29, 2026).
  - htmlcompressor.com incorrectly converts no-break spaces to spaces which can give an impression of greater effectiveness (last confirmed Apr 4, 2026).
  - htmlnano’s maximum minification removes some code that is in use—e.g., SVG sprite symbols that other SVGs reference, `:host` rules of declarative shadow DOM, and no-break spaces next to elements—which can give an impression of greater effectiveness (last confirmed Oct 1, 2026).
  - minify can’t limit minification to HTML (it always minifies CSS and JavaScript, too), which is why it only takes part in maximum minification.
    + Note: minify’s npm package includes native libraries for macOS on ARM, Linux on x64 and ARM, and Windows on x64; on other platforms, building the library requires Go 1.24+ and a C compiler (without it, minify’s results will show as “n/a”).
  - Minimize only minifies HTML.
  - [HTML Minifier Next](https://github.com/j9t/html-minifier-next) isn’t included anymore as it was merged with and continues as HTML Minifier (as of HTML Minifier 5).
* Sites: The sample set (sites.json) is shared with [HTML Minifier’s backtest](https://github.com/j9t/html-minifier/blob/main/backtest/sites.json)—when changing one, change both. sites.pool.json keeps candidates for the sample set, sites that currently fail (e.g., because they block requests), and discarded sites. (Sites need to serve at least 10 KB of HTML, as smaller pages are mostly app shells or error pages, with little to minify.)
* Configuration: Each minifier runs with a general configuration for all sites, with all options enabled that aren’t meant to produce non-conformant markup. Exceptions are options that would seriously distort the results, as noted above. Where a minifier offers a dedicated option to handle a case correctly (e.g., HTML Minifier’s `inlineCustomElements` for custom elements that are displayed inline), its output is not considered incorrect, even when that option isn’t set here (specifying custom settings for all sites for all minifiers is impractical).
* Calculation:
  - Calculations are done based on bytes, which are used to compare effectiveness.
  - Failed sites are not excluded from the calculation for the average result, but counted as unminified. This avoids test failures advantaging the respective minifier.
  - Processing times cover the minification call only (not reading, writing, or compressing files). Each local minifier runs in its own process and first runs once on all sites (untimed) to warm up. Per site, each then gets three more untimed warm-up runs, followed by five timed runs that the minifiers take in turns, in rotating order, so that system load affects all of them alike; the median of these runs is the site’s time. Sites are only timed when the system is mostly idle, and unsteady timings get re-measured. Minification caches that persist across calls are disabled where possible.
  - Average and median processing times of local minifiers are based on the sites all of them processed. Times within 5% of the fastest also count as fastest, as smaller differences are within measurement noise. htmlcompressor.com’s times are estimates: the difference between its response time and that of a request with the same content but minification off (which still removes comments). Network jitter makes estimates for single sites unreliable, so only averages and medians are shown, only if the average exceeds twice its standard error (otherwise “network noise”), and they don’t count as fastest.
* Benchmarks are currently run manually but may be automated in the future.
* Website: The results are also available on [the project website](https://j9t.github.io/minifier-benchmarks/), whose data (`site/public/data/`) each benchmark run updates. To preview the site locally, run `npm run serve`; `npm run build:site` builds the minified site into site/build/ (`npm run preview:site` serves that build).