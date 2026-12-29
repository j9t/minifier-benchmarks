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

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [HTML Minifier Terser](https://github.com/terser/html-minifier-terser) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 86<br>(–18.4%) | ***84<br>(–19.7%)*** | 85<br>(–18.6%) | 89<br>(–15.1%) | 86<br>(–18.5%) | n/a | 86<br>(–18.5%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 67 | 62<br>(–7.2%) | 61<br>(–7.8%) | 62<br>(–7.2%) | 62<br>(–6.9%) | ***61<br>(–7.9%)*** | n/a | 61<br>(–7.7%) | 62<br>(–6.9%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–17.9%) | ***111<br>(–19.1%)*** | 112<br>(–17.7%) | 114<br>(–16.8%) | 112<br>(–18.3%) | n/a | 113<br>(–17.5%) | 113<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.1%) | ***49<br>(–20.9%)*** | 50<br>(–19.6%) | 51<br>(–19%) | 49<br>(–20.7%) | n/a | 50<br>(–19.9%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 479 | 425<br>(–11.3%) | 413<br>(–13.8%) | 429<br>(–10.5%) | n/a | ***412<br>(–14%)*** | n/a | 429<br>(–10.5%) | 472<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 62<br>(–31%) | ***60<br>(–32.5%)*** | 63<br>(–30%) | 64<br>(–29%) | 61<br>(–31.7%) | n/a | 63<br>(–29.9%) | 63<br>(–29.1%) |
| [Alianza Contra la Corrupción](https://alianzacontracorrupcion.es/) | 14 | 13<br>(–7.9%) | ***13<br>(–8%)*** | 13<br>(–7.9%) | 13<br>(–6.1%) | 13<br>(–7.6%) | n/a | 13<br>(–7.6%) | 13<br>(–7.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 186 | 160<br>(–13.8%) | 157<br>(–15.5%) | 162<br>(–12.8%) | 165<br>(–11.3%) | ***157<br>(–15.6%)*** | n/a | 161<br>(–13.4%) | 164<br>(–11.8%) |
| [Anti Corruption](https://info.anti-corruption.org/) | 246 | 233<br>(–5.5%) | ***231<br>(–6.3%)*** | 235<br>(–4.6%) | 237<br>(–4%) | 234<br>(–5.1%) | n/a | 235<br>(–4.7%) | 236<br>(–4%) |
| [Archive Genocide](https://archivegenocide.com/) | 23 | 20<br>(–13.7%) | 20<br>(–13.8%) | 20<br>(–13.5%) | 20<br>(–12.9%) | ***20<br>(–13.9%)*** | n/a | 20<br>(–13.8%) | 20<br>(–12.4%) |
| [Association for Progressive Communications](https://www.apc.org/) | 52 | 45<br>(–14%) | ***44<br>(–15.6%)*** | 45<br>(–14%) | 45<br>(–13.1%) | 45<br>(–14.4%) | n/a | 45<br>(–14.2%) | 45<br>(–13.7%) |
| [BBC](https://www.bbc.co.uk/) | 830 | 819<br>(–1.4%) | ***817<br>(–1.6%)*** | 821<br>(–1.1%) | n/a | 817<br>(–1.6%) | n/a | 820<br>(–1.2%) | 824<br>(–0.8%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 103 | 87<br>(–15.8%) | ***83<br>(–19%)*** | 88<br>(–14.6%) | 89<br>(–13.7%) | 86<br>(–16.9%) | n/a | 87<br>(–15.4%) | 88<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.5%) | ***33<br>(–9%)*** | 33<br>(–8.5%) | 35<br>(–2.3%) | 33<br>(–8.6%) | n/a | 33<br>(–8.5%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 276 | 259<br>(–6%) | ***208<br>(–24.3%)*** | 262<br>(–5%) | 272<br>(–1.2%) | 212<br>(–23%) | n/a | 261<br>(–5.1%) | 272<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 54<br>(–24.8%) | ***54<br>(–24.9%)*** | 54<br>(–24.8%) | 56<br>(–21.8%) | 54<br>(–24.8%) | n/a | 54<br>(–24.3%) | 56<br>(–21.9%) |
| [CERN](https://home.cern/) | 356 | 343<br>(–3.8%) | 339<br>(–4.7%) | 343<br>(–3.6%) | n/a | ***338<br>(–5.2%)*** | n/a | 343<br>(–3.7%) | 344<br>(–3.4%) |
| [Citizen Lab](https://citizenlab.ca/) | 134 | 126<br>(–5.7%) | ***126<br>(–6%)*** | 127<br>(–5.1%) | 128<br>(–4.7%) | 126<br>(–5.7%) | n/a | 127<br>(–5.4%) | 128<br>(–4.6%) |
| [Codeberg](https://codeberg.org/) | 34 | 31<br>(–9%) | ***30<br>(–9.6%)*** | 31<br>(–9%) | 31<br>(–8.2%) | 31<br>(–9.2%) | n/a | 31<br>(–9.1%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 114<br>(–7.8%) | ***110<br>(–10.9%)*** | 114<br>(–7.6%) | 116<br>(–6%) | 113<br>(–8.6%) | n/a | 114<br>(–7.7%) | 116<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 329 | 306<br>(–6.7%) | ***302<br>(–8.1%)*** | 307<br>(–6.7%) | n/a | 303<br>(–7.8%) | n/a | 306<br>(–6.8%) | 308<br>(–6.2%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 112<br>(–1.3%) | ***111<br>(–1.9%)*** | 113<br>(–0.8%) | 113<br>(–0.7%) | 112<br>(–1.3%) | n/a | 113<br>(–0.8%) | 113<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 114 | 101<br>(–11.5%) | ***99<br>(–12.9%)*** | 102<br>(–10.4%) | 103<br>(–9.9%) | 101<br>(–10.9%) | n/a | 102<br>(–10.5%) | 103<br>(–9.6%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 276 | 220<br>(–20.5%) | ***216<br>(–21.7%)*** | 221<br>(–20.1%) | 268<br>(–3%) | 218<br>(–21.2%) | n/a | 221<br>(–20.1%) | 268<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–29.2%) | 16<br>(–30.9%) | 16<br>(–29.5%) | 16<br>(–27.7%) | ***16<br>(–31%)*** | n/a | 16<br>(–29.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 254 | 180<br>(–29.1%) | ***176<br>(–30.9%)*** | 180<br>(–29.1%) | 184<br>(–27.7%) | 176<br>(–30.6%) | n/a | 180<br>(–29%) | 183<br>(–27.9%) |
| [DLR](https://www.dlr.de/) | 561 | 555<br>(–0.9%) | ***553<br>(–1.3%)*** | 556<br>(–0.9%) | n/a | 555<br>(–1.1%) | n/a | 555<br>(–0.9%) | 558<br>(–0.5%) |
| [dxsrc](https://dxsrc.org/) | 244 | 244<br>(0%) | 244<br>(0%) | 246<br>(+0.8%) | ***243<br>(–0.2%)*** | 244<br>(0%) | n/a | 244<br>(0%) | 263<br>(+7.8%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7647 | 7178<br>(–6.1%) | ***7035<br>(–8%)*** | 7105<br>(–7.1%) | n/a | 7093<br>(–7.2%) | n/a | 7185<br>(–6%) | 7206<br>(–5.8%) |
| [EDRi](https://edri.org/) | 87 | 80<br>(–8.1%) | ***79<br>(–8.7%)*** | 80<br>(–7.1%) | 81<br>(–6.3%) | 80<br>(–7.5%) | n/a | 81<br>(–7.1%) | 81<br>(–6.4%) |
| [EFF](https://www.eff.org/) | 54 | 48<br>(–10.7%) | ***46<br>(–13.9%)*** | 48<br>(–10.8%) | 50<br>(–8.1%) | 47<br>(–12.7%) | n/a | 48<br>(–11.7%) | 49<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.5%)*** | 192<br>(–20%) | 205<br>(–14.5%) | 200<br>(–16.6%) | n/a | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 53 | 36<br>(–31.3%) | ***36<br>(–31.6%)*** | 36<br>(–31.2%) | 37<br>(–30.4%) | 36<br>(–31.4%) | n/a | 36<br>(–30.9%) | 37<br>(–30.5%) |
| [European Green Party](https://europeangreens.eu/) | 439 | 433<br>(–1.5%) | ***432<br>(–1.8%)*** | 432<br>(–1.6%) | n/a | 432<br>(–1.7%) | n/a | 432<br>(–1.7%) | 437<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 285<br>(–4%) | ***284<br>(–4.3%)*** | 285<br>(–3.9%) | n/a | 284<br>(–4.2%) | n/a | 285<br>(–3.9%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 216 | 208<br>(–3.5%) | ***197<br>(–8.9%)*** | 209<br>(–3.2%) | 210<br>(–2.6%) | 201<br>(–6.9%) | n/a | 209<br>(–3.3%) | 210<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 154 | 100<br>(–35.3%) | ***90<br>(–41.4%)*** | 99<br>(–35.6%) | 101<br>(–34.4%) | 92<br>(–40.5%) | n/a | 99<br>(–35.9%) | 100<br>(–35.1%) |
| [FAZ](https://www.faz.net/aktuell/) | 1474 | 1416<br>(–3.9%) | ***1395<br>(–5.3%)*** | 1420<br>(–3.7%) | n/a | 1413<br>(–4.1%) | n/a | 1419<br>(–3.8%) | 1423<br>(–3.5%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 949 | 813<br>(–14.3%) | ***770<br>(–18.9%)*** | 826<br>(–13%) | n/a | 822<br>(–13.4%) | n/a | 828<br>(–12.8%) | 825<br>(–13.1%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 124 | 119<br>(–4.5%) | ***118<br>(–5.2%)*** | 119<br>(–3.9%) | 120<br>(–3.3%) | 118<br>(–4.9%) | n/a | 119<br>(–4.1%) | 120<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***60<br>(–16.6%)*** | 65<br>(–9.3%) | 68<br>(–5.1%) | 61<br>(–15.2%) | n/a | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 188 | 137<br>(–27.2%) | ***136<br>(–27.4%)*** | 137<br>(–27%) | 138<br>(–26.4%) | 136<br>(–27.3%) | n/a | 137<br>(–27.2%) | 138<br>(–26.6%) |
| [Front-End Social](https://front-end.social/) | 37 | ***34<br>(–8%)*** | ***34<br>(–8%)*** | 35<br>(–4.4%) | 35<br>(–4%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.2%) |
| [Gaza Genocide Center](https://www.gazagenocide.org/) | 114 | 112<br>(–1.8%) | 111<br>(–2.8%) | 112<br>(–1.4%) | 113<br>(–0.9%) | ***110<br>(–3.2%)*** | n/a | 112<br>(–1.5%) | 113<br>(–1%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***11<br>(–26.9%)*** | 12<br>(–19.2%) | 12<br>(–17%) | 11<br>(–26.3%) | n/a | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [GIGW](https://guidelines.india.gov.in/) | 117 | 94<br>(–19.5%) | ***93<br>(–20.5%)*** | 95<br>(–18.8%) | 96<br>(–18.1%) | 94<br>(–19.6%) | n/a | 95<br>(–19%) | 95<br>(–18.4%) |
| [Ground News](https://ground.news/) | 2770 | 2727<br>(–1.6%) | ***2670<br>(–3.6%)*** | 2737<br>(–1.2%) | n/a | 2705<br>(–2.4%) | n/a | 2737<br>(–1.2%) | 2755<br>(–0.6%) |
| [heise online](https://www.heise.de/) | 899 | 878<br>(–2.4%) | ***858<br>(–4.6%)*** | 882<br>(–1.9%) | n/a | 866<br>(–3.7%) | n/a | 881<br>(–2%) | 883<br>(–1.8%) |
| [Hiperderecho](https://hiperderecho.org/) | 64 | 62<br>(–3.6%) | ***62<br>(–4.3%)*** | 62<br>(–3.4%) | 63<br>(–2.7%) | 62<br>(–4%) | n/a | 62<br>(–3.6%) | 62<br>(–3%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 402 | 373<br>(–7%) | ***371<br>(–7.6%)*** | 376<br>(–6.3%) | n/a | 374<br>(–6.9%) | n/a | 376<br>(–6.4%) | 380<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | 119<br>(–2.9%) | ***119<br>(–3%)*** | 121<br>(–1.2%) | 119<br>(–2.8%) | n/a | 119<br>(–2.7%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.2%) | 151<br>(–0.2%) | 151<br>(–0.2%) | ***151<br>(–0.2%)*** | 151<br>(–0.2%) | n/a | 151<br>(–0.2%) | 158<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 283 | 240<br>(–15.1%) | ***236<br>(–16.4%)*** | 241<br>(–14.7%) | 244<br>(–13.5%) | 237<br>(–16%) | n/a | 241<br>(–14.6%) | 244<br>(–13.8%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.4%) | ***32<br>(–61.8%)*** | 34<br>(–59.3%) | 36<br>(–57.2%) | 32<br>(–61%) | n/a | 34<br>(–59.4%) | 35<br>(–58.4%) |
| [Igalia](https://www.igalia.com/) | 50 | 39<br>(–20.7%) | ***39<br>(–21.4%)*** | 39<br>(–21%) | 40<br>(–19.8%) | 39<br>(–21.1%) | n/a | 39<br>(–20.7%) | 40<br>(–20.3%) |
| [iLaw](https://www.ilaw.or.th/) | 414 | 392<br>(–5.3%) | ***386<br>(–6.8%)*** | 394<br>(–4.7%) | n/a | 392<br>(–5.4%) | n/a | 395<br>(–4.7%) | 397<br>(–4.2%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2622 | 2611<br>(–0.4%) | ***2608<br>(–0.5%)*** | 2615<br>(–0.2%) | n/a | 2609<br>(–0.5%) | n/a | 2615<br>(–0.3%) | 2615<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 669 | 643<br>(–3.9%) | ***638<br>(–4.6%)*** | 643<br>(–3.8%) | n/a | 640<br>(–4.3%) | n/a | 643<br>(–3.9%) | 646<br>(–3.4%) |
| [inkyfada](https://inkyfada.com/fr/) | 294 | 257<br>(–12.6%) | ***239<br>(–18.7%)*** | 261<br>(–11.3%) | n/a | 255<br>(–13.1%) | n/a | 260<br>(–11.5%) | 262<br>(–10.9%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 138<br>(–8.3%) | ***138<br>(–8.9%)*** | 140<br>(–7.1%) | 143<br>(–5%) | 139<br>(–7.6%) | n/a | 140<br>(–7.1%) | 144<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 138 | 79<br>(–42.9%) | ***76<br>(–44.7%)*** | 80<br>(–41.8%) | 82<br>(–40.5%) | 78<br>(–43.3%) | n/a | 79<br>(–42.9%) | 81<br>(–41.1%) |
| [ITWeb](https://www.itweb.co.za/) | 326 | 300<br>(–8.2%) | ***278<br>(–14.7%)*** | 306<br>(–6.3%) | n/a | 285<br>(–12.7%) | n/a | 304<br>(–6.7%) | 304<br>(–6.7%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 360<br>(–12.9%) | ***356<br>(–13.8%)*** | 361<br>(–12.8%) | n/a | 357<br>(–13.7%) | n/a | 361<br>(–12.9%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 118 | 115<br>(–2.9%) | ***113<br>(–4.2%)*** | 115<br>(–3%) | 116<br>(–1.5%) | 113<br>(–4.2%) | n/a | 115<br>(–2.9%) | 116<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | ***50<br>(–1.9%)*** | 51<br>(–1.1%) | 51<br>(–0.8%) | 50<br>(–1.7%) | n/a | 50<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 155 | 147<br>(–5%) | ***146<br>(–6.1%)*** | 148<br>(–4.7%) | 149<br>(–4.3%) | 146<br>(–5.7%) | n/a | 147<br>(–5%) | 148<br>(–4.4%) |
| [KICTANet](https://www.kictanet.or.ke/) | 1010 | 986<br>(–2.4%) | ***983<br>(–2.6%)*** | 988<br>(–2.2%) | n/a | 986<br>(–2.4%) | n/a | 987<br>(–2.3%) | 987<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 203 | 186<br>(–8.4%) | ***179<br>(–11.7%)*** | 187<br>(–8%) | 191<br>(–5.8%) | 183<br>(–9.6%) | n/a | 187<br>(–8%) | 191<br>(–6.1%) |
| [KoRo](https://www.koro.com/) | 1092 | 1045<br>(–4.3%) | ***1036<br>(–5.1%)*** | 1055<br>(–3.4%) | n/a | 1045<br>(–4.3%) | n/a | 1055<br>(–3.4%) | 1066<br>(–2.4%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 85 | 78<br>(–9.3%) | ***74<br>(–12.9%)*** | 79<br>(–7.8%) | 79<br>(–7.5%) | 75<br>(–12.8%) | n/a | 78<br>(–8.4%) | 78<br>(–8.8%) |
| [Ladybird](https://ladybird.org/) | 39 | 36<br>(–6.1%) | ***36<br>(–6.7%)*** | 36<br>(–6.1%) | 37<br>(–5.4%) | 36<br>(–6.2%) | n/a | 37<br>(–5.8%) | 37<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 731 | 715<br>(–2.2%) | 704<br>(–3.7%) | 718<br>(–1.8%) | n/a | ***701<br>(–4.1%)*** | n/a | 718<br>(–1.8%) | 720<br>(–1.5%) |
| [Legal Resources Centre](https://lrc.org.za/) | 263 | 260<br>(–1.3%) | ***250<br>(–5%)*** | 260<br>(–1.2%) | 261<br>(–0.8%) | 251<br>(–4.5%) | n/a | 260<br>(–1.2%) | 261<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 12<br>(–30.6%) | ***12<br>(–31.4%)*** | 12<br>(–30.2%) | 12<br>(–27%) | 12<br>(–30.1%) | n/a | 12<br>(–30.1%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 171 | 147<br>(–13.7%) | ***91<br>(–46.6%)*** | 148<br>(–13.2%) | 149<br>(–12.7%) | 143<br>(–16.1%) | n/a | 147<br>(–13.6%) | 148<br>(–13.4%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 34<br>(–8%) | ***34<br>(–8%)*** | 35<br>(–4.4%) | 35<br>(–4.1%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 115 | 67<br>(–41.6%) | ***67<br>(–41.8%)*** | 67<br>(–41.6%) | 70<br>(–39%) | 68<br>(–40.6%) | n/a | 67<br>(–41.5%) | 70<br>(–39.4%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 348 | 301<br>(–13.4%) | ***295<br>(–15.1%)*** | 306<br>(–12.1%) | n/a | 299<br>(–14.1%) | n/a | 306<br>(–12.1%) | 306<br>(–12%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 339 | 309<br>(–9.1%) | ***302<br>(–11.1%)*** | 310<br>(–8.8%) | n/a | 305<br>(–10%) | n/a | 309<br>(–8.9%) | 315<br>(–7.1%) |
| [Meduza](https://meduza.io/en) | 173 | 171<br>(–1%) | ***171<br>(–1.3%)*** | 171<br>(–0.8%) | 172<br>(–0.7%) | 171<br>(–1%) | n/a | 171<br>(–0.8%) | 171<br>(–0.8%) |
| [Mistral AI](https://mistral.ai/) | 295 | 283<br>(–4%) | ***230<br>(–22%)*** | 286<br>(–2.9%) | n/a | 237<br>(–19.4%) | n/a | 286<br>(–2.9%) | 291<br>(–1.1%) |
| [Mondoweiss](https://mondoweiss.net/) | 127 | 115<br>(–10.1%) | ***111<br>(–12.7%)*** | 115<br>(–9.9%) | 116<br>(–9.3%) | 112<br>(–12.2%) | n/a | 115<br>(–10%) | 116<br>(–9.2%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 36<br>(–24.2%) | ***35<br>(–25.9%)*** | 36<br>(–24.1%) | 37<br>(–22.1%) | 35<br>(–25.8%) | n/a | 35<br>(–25.5%) | 37<br>(–22.8%) |
| [netzpolitik.org](https://netzpolitik.org/) | 343 | 318<br>(–7.2%) | ***316<br>(–7.8%)*** | 319<br>(–7.1%) | n/a | 317<br>(–7.6%) | n/a | 319<br>(–7%) | 320<br>(–6.5%) |
| [Nextcloud](https://nextcloud.com/) | 238 | 213<br>(–10.6%) | ***208<br>(–12.9%)*** | 216<br>(–9.2%) | 218<br>(–8.3%) | 210<br>(–12%) | n/a | 214<br>(–10.1%) | 215<br>(–9.8%) |
| [Nikkei](https://www.nikkei.com/) | 688 | 643<br>(–6.5%) | ***625<br>(–9.1%)*** | 643<br>(–6.5%) | n/a | 640<br>(–6.9%) | n/a | 643<br>(–6.4%) | 679<br>(–1.3%) |
| [noyb](https://noyb.eu/en) | 47 | 35<br>(–25.2%) | ***34<br>(–26.2%)*** | 35<br>(–25.3%) | 36<br>(–23.5%) | 35<br>(–25.9%) | n/a | 35<br>(–25.2%) | 36<br>(–23.8%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 125 | 120<br>(–3.7%) | 119<br>(–4.9%) | 120<br>(–3.6%) | 121<br>(–2.8%) | ***118<br>(–5.3%)*** | n/a | 120<br>(–3.6%) | 121<br>(–2.8%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 366 | 363<br>(–0.9%) | ***360<br>(–1.7%)*** | 363<br>(–0.8%) | n/a | 361<br>(–1.4%) | n/a | 363<br>(–0.8%) | 364<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 103<br>(–5.8%) | ***96<br>(–12.1%)*** | 104<br>(–5.4%) | 104<br>(–5%) | 97<br>(–11.1%) | n/a | 104<br>(–5.5%) | 104<br>(–5.1%) |
| [OpenMedia](https://openmedia.org/) | 67 | 58<br>(–13.2%) | ***56<br>(–16.3%)*** | 59<br>(–12.5%) | 59<br>(–11.8%) | 58<br>(–13.1%) | n/a | 59<br>(–12.6%) | 59<br>(–12%) |
| [Opera](https://www.opera.com/) | 193 | 142<br>(–26.3%) | ***141<br>(–27.2%)*** | 143<br>(–26.1%) | 144<br>(–25.4%) | 142<br>(–26.4%) | n/a | 143<br>(–26.1%) | 143<br>(–26%) |
| [OZeWAI](https://ozewai.org/) | 148 | 144<br>(–3%) | ***143<br>(–3.8%)*** | 144<br>(–2.7%) | 145<br>(–2.1%) | 143<br>(–3.5%) | n/a | 144<br>(–3%) | 145<br>(–2.1%) |
| [Página 12](https://www.pagina12.com.ar/) | 895 | 895<br>(0%) | ***880<br>(–1.7%)*** | 886<br>(–1%) | n/a | 881<br>(–1.6%) | n/a | 885<br>(–1%) | 888<br>(–0.7%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 414 | 350<br>(–15.5%) | ***340<br>(–18%)*** | 351<br>(–15.3%) | n/a | 344<br>(–16.9%) | n/a | 351<br>(–15.3%) | 389<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 139 | 133<br>(–4.2%) | ***130<br>(–6.8%)*** | 133<br>(–4%) | 136<br>(–2.3%) | 130<br>(–6.4%) | n/a | 133<br>(–4.2%) | 136<br>(–2.1%) |
| [Piccalilli](https://piccalil.li/) | 83 | 79<br>(–4.6%) | ***79<br>(–4.7%)*** | 80<br>(–3.8%) | 81<br>(–2.4%) | 79<br>(–4.4%) | n/a | 79<br>(–4%) | 81<br>(–2.5%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–27.7%) | ***58<br>(–29.7%)*** | 62<br>(–25.4%) | 63<br>(–24.7%) | 61<br>(–27%) | n/a | 62<br>(–25.3%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 451 | 416<br>(–7.8%) | 412<br>(–8.8%) | 420<br>(–7%) | n/a | ***408<br>(–9.7%)*** | n/a | 419<br>(–7.3%) | 443<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 259 | 167<br>(–35.6%) | ***73<br>(–71.7%)*** | 167<br>(–35.7%) | 168<br>(–35.1%) | 166<br>(–36%) | n/a | 167<br>(–35.5%) | 167<br>(–35.4%) |
| [Qiita](https://qiita.com/) | 416 | 403<br>(–2.9%) | ***403<br>(–3%)*** | 405<br>(–2.6%) | n/a | 403<br>(–2.9%) | n/a | 405<br>(–2.6%) | 408<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | ***28<br>(–25.3%)*** | 31<br>(–15.1%) | 32<br>(–13.5%) | 31<br>(–16.8%) | n/a | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 127 | 125<br>(–1.7%) | ***125<br>(–1.8%)*** | 126<br>(–1.1%) | 126<br>(–1%) | 125<br>(–1.3%) | n/a | 125<br>(–1.2%) | 126<br>(–1.1%) |
| [R3D](https://r3d.mx/) | 311 | 306<br>(–1.4%) | ***306<br>(–1.6%)*** | 307<br>(–1.4%) | n/a | 306<br>(–1.6%) | n/a | 306<br>(–1.4%) | 307<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 790 | 745<br>(–5.6%) | ***738<br>(–6.5%)*** | 753<br>(–4.6%) | n/a | 750<br>(–5%) | n/a | 754<br>(–4.6%) | 762<br>(–3.6%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 69<br>(–2.3%) | ***66<br>(–6.7%)*** | 69<br>(–2.2%) | 69<br>(–2%) | 67<br>(–5.3%) | n/a | 69<br>(–2.2%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 115 | 104<br>(–9.2%) | ***103<br>(–9.9%)*** | 104<br>(–9.1%) | 107<br>(–7.1%) | 104<br>(–9.5%) | n/a | 104<br>(–9.3%) | 106<br>(–7.3%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 170<br>(–7.4%) | ***168<br>(–8.4%)*** | 171<br>(–6.7%) | 174<br>(–4.9%) | 170<br>(–7.4%) | n/a | 171<br>(–6.7%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32.1%) | ***84<br>(–37.2%)*** | 91<br>(–31.8%) | 93<br>(–30.6%) | 84<br>(–37.2%) | n/a | 91<br>(–32.1%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 813 | 784<br>(–3.5%) | ***777<br>(–4.3%)*** | 786<br>(–3.3%) | n/a | 783<br>(–3.6%) | n/a | 786<br>(–3.3%) | 791<br>(–2.6%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.8%) | ***30<br>(–10.9%)*** | 31<br>(–9.8%) | 32<br>(–7.3%) | 30<br>(–10.7%) | n/a | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 22 | 19<br>(–13.2%) | ***19<br>(–14.5%)*** | 19<br>(–13.2%) | 20<br>(–10.8%) | 19<br>(–14.3%) | n/a | 19<br>(–13.3%) | 19<br>(–11.2%) |
| [SFLC.in](https://sflc.in/) | 167 | 161<br>(–3%) | ***159<br>(–4.6%)*** | 163<br>(–2.2%) | 164<br>(–1.5%) | 161<br>(–3.6%) | n/a | 163<br>(–2.2%) | 164<br>(–1.4%) |
| [SitePoint](https://www.sitepoint.com/) | 223 | 219<br>(–1.9%) | ***217<br>(–3%)*** | 221<br>(–0.9%) | 222<br>(–0.7%) | 219<br>(–2%) | n/a | 221<br>(–1%) | 222<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 323 | 322<br>(–0.3%) | ***321<br>(–0.5%)*** | 322<br>(–0.2%) | n/a | 322<br>(–0.3%) | n/a | 322<br>(–0.3%) | 323<br>(0%) |
| [SMEX](https://smex.org/) | 190 | 186<br>(–2.1%) | ***180<br>(–5.4%)*** | 186<br>(–1.9%) | 187<br>(–1.5%) | 180<br>(–5.2%) | n/a | 186<br>(–2%) | 187<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 362 | 352<br>(–2.6%) | ***349<br>(–3.4%)*** | 354<br>(–2%) | n/a | 352<br>(–2.6%) | n/a | 354<br>(–2.1%) | 356<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 61 | 43<br>(–28.7%) | ***42<br>(–30.6%)*** | 43<br>(–28.6%) | 44<br>(–27.4%) | 43<br>(–29.7%) | n/a | 44<br>(–28.3%) | 44<br>(–27.5%) |
| [TAZ](https://taz.de/) | 390 | 362<br>(–7.3%) | ***339<br>(–13%)*** | 361<br>(–7.5%) | n/a | 355<br>(–9%) | n/a | 362<br>(–7.2%) | 364<br>(–6.8%) |
| [TEDIC](https://www.tedic.org/) | 100 | 89<br>(–10.4%) | ***87<br>(–12.6%)*** | 90<br>(–10.1%) | 90<br>(–9.3%) | 89<br>(–10.4%) | n/a | 90<br>(–10.1%) | 90<br>(–10%) |
| [TetraLogical](https://tetralogical.com/) | 95 | 87<br>(–8.2%) | ***87<br>(–8.5%)*** | 88<br>(–6.6%) | 89<br>(–6.4%) | 88<br>(–7.3%) | n/a | 88<br>(–6.6%) | 89<br>(–6.4%) |
| [The Daily Star](https://www.thedailystar.net/) | 282 | 225<br>(–20.2%) | ***223<br>(–20.9%)*** | 225<br>(–20.1%) | 229<br>(–18.8%) | 225<br>(–20.1%) | n/a | 226<br>(–19.7%) | 227<br>(–19.5%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 372 | 362<br>(–2.5%) | ***357<br>(–4%)*** | 363<br>(–2.2%) | n/a | 359<br>(–3.3%) | n/a | 363<br>(–2.2%) | 368<br>(–1.1%) |
| [The Left](https://left.eu/) | 168 | 148<br>(–12.2%) | ***143<br>(–14.8%)*** | 149<br>(–11.4%) | 155<br>(–7.8%) | 146<br>(–13.5%) | n/a | 148<br>(–11.9%) | 155<br>(–7.9%) |
| [The Register](https://www.theregister.com/) | 1109 | 887<br>(–20%) | ***836<br>(–24.6%)*** | 891<br>(–19.6%) | n/a | 855<br>(–22.9%) | n/a | 890<br>(–19.8%) | 891<br>(–19.6%) |
| [The Spinoff](https://thespinoff.co.nz/) | 479 | 462<br>(–3.5%) | ***441<br>(–7.9%)*** | 470<br>(–1.8%) | n/a | 443<br>(–7.5%) | n/a | 469<br>(–2%) | 473<br>(–1.2%) |
| [Threema](https://threema.com/en) | 693 | 465<br>(–33%) | ***362<br>(–47.8%)*** | 467<br>(–32.6%) | n/a | 367<br>(–47%) | n/a | 488<br>(–29.6%) | 367<br>(–47.1%) |
| [Toss Tech](https://toss.tech/) | 333 | 331<br>(–0.7%) | ***331<br>(–0.8%)*** | 331<br>(–0.6%) | 332<br>(–0.5%) | 331<br>(–0.8%) | n/a | 331<br>(–0.6%) | 331<br>(–0.5%) |
| [TPGi](https://www.tpgi.com/) | 393 | 376<br>(–4.2%) | ***374<br>(–4.7%)*** | 379<br>(–3.6%) | n/a | 375<br>(–4.4%) | n/a | 378<br>(–3.6%) | 383<br>(–2.3%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | ***56<br>(–5.5%)*** | 56<br>(–4.7%) | 57<br>(–3.3%) | 56<br>(–5.3%) | n/a | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 79<br>(–4.2%) | 78<br>(–4.7%) | 79<br>(–3.9%) | 80<br>(–2.8%) | ***78<br>(–4.8%)*** | n/a | 79<br>(–4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 266 | 248<br>(–6.8%) | ***246<br>(–7.4%)*** | 251<br>(–5.3%) | 257<br>(–3.3%) | 250<br>(–5.9%) | n/a | 251<br>(–5.7%) | 256<br>(–3.6%) |
| [United Nations](https://www.un.org/en/) | 160 | 138<br>(–14%) | ***133<br>(–17%)*** | 138<br>(–14.2%) | 140<br>(–12.8%) | 134<br>(–16.8%) | n/a | 138<br>(–14.3%) | 140<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 69<br>(–12.6%) | ***69<br>(–13.2%)*** | 70<br>(–11.9%) | 71<br>(–10.8%) | 69<br>(–12.3%) | n/a | 70<br>(–12.1%) | 71<br>(–10.8%) |
| [W3C](https://www.w3.org/) | 49 | 40<br>(–19.5%) | ***40<br>(–19.8%)*** | 40<br>(–19.3%) | 41<br>(–18%) | 40<br>(–19.4%) | n/a | 40<br>(–19.4%) | 41<br>(–18%) |
| [Who Funds My Rep](https://whofundsmyrep.com/) | 32 | 28<br>(–11.7%) | ***28<br>(–11.8%)*** | 28<br>(–11.6%) | 29<br>(–10%) | 28<br>(–11.7%) | n/a | 28<br>(–11.5%) | 28<br>(–11.7%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 234 | 222<br>(–4.9%) | ***220<br>(–5.9%)*** | 223<br>(–4.4%) | 225<br>(–3.6%) | 222<br>(–4.8%) | n/a | 223<br>(–4.5%) | 225<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 252 | 237<br>(–6%) | ***234<br>(–7.4%)*** | 237<br>(–6%) | 241<br>(–4.5%) | 234<br>(–7.3%) | n/a | 237<br>(–6%) | 241<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 233 | 212<br>(–9%) | ***209<br>(–10%)*** | 213<br>(–8.4%) | 216<br>(–7.3%) | 211<br>(–9.2%) | n/a | 213<br>(–8.4%) | 216<br>(–7.2%) |
| [Yle](https://yle.fi/) | 521 | 515<br>(–1%) | ***490<br>(–5.9%)*** | 516<br>(–1%) | n/a | 494<br>(–5.1%) | n/a | 516<br>(–0.9%) | 516<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 350 | 346<br>(–1%) | ***337<br>(–3.5%)*** | 348<br>(–0.5%) | n/a | 343<br>(–1.8%) | n/a | 348<br>(–0.6%) | 348<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 79 | 54<br>(–31.6%) | ***53<br>(–32.5%)*** | 56<br>(–28.9%) | 56<br>(–28.2%) | 55<br>(–29.8%) | n/a | 56<br>(–28.8%) | 56<br>(–28.2%) |
| [稀土掘金](https://juejin.cn/) | 76 | 72<br>(–4.7%) | ***71<br>(–6.9%)*** | 73<br>(–3.8%) | 73<br>(–3.3%) | 73<br>(–4.2%) | n/a | 73<br>(–3.9%) | 73<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 143/143 | 143/143 | 143/143 | 98/143 | 143/143 | n/a | 143/143 | 143/143 |
| **Average processing time** |  | 20 ms | 18 ms | 28 ms | 285 ms<br>(estimate) | 50 ms | n/a | ***3.9 ms*** | 91 ms |
| **Median processing time** |  | 10 ms | 7.5 ms | 12 ms | 135 ms<br>(estimate) | 21 ms | n/a | ***1.8 ms*** | 30 ms |
| **Average result (KB)** | 341 | 316<br>(–7.3%) | ***308<br>(–9.7%)*** | 317<br>(–7.1%) | 332<br>(–2.6%) | 312<br>(–8.5%) | n/a | 317<br>(–7%) | 320<br>(–6.1%) |

## 2. Maximum Minification Compared

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [HTML Minifier Terser](https://github.com/terser/html-minifier-terser) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 81<br>(–23.2%) | ***78<br>(–25.3%)*** | 80<br>(–23.5%) | 84<br>(–19.6%) | 79<br>(–25.1%) | 82<br>(–21.7%) | 81<br>(–23.2%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 67 | 60<br>(–10.7%) | 43<br>(–35.8%) | 58<br>(–12.7%) | 60<br>(–9.6%) | ***41<br>(–38.7%)*** | 60<br>(–9.9%) | 59<br>(–11.1%) | 62<br>(–6.9%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–18%) | 110<br>(–19.2%) | 111<br>(–18.4%) | 113<br>(–17%) | ***108<br>(–21.2%)*** | 112<br>(–17.7%) | 112<br>(–17.7%) | 113<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.1%) | ***49<br>(–21.1%)*** | 50<br>(–19.9%) | 50<br>(–19.1%) | 49<br>(–21.1%) | 50<br>(–20.1%) | 50<br>(–20%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 479 | 423<br>(–11.8%) | 414<br>(–13.7%) | 426<br>(–11.1%) | n/a | ***407<br>(–15.2%)*** | 426<br>(–11.2%) | 427<br>(–11%) | 472<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 49<br>(–45.4%) | 45<br>(–49.3%) | 46<br>(–48.9%) | 49<br>(–45.8%) | ***40<br>(–55.8%)*** | 47<br>(–47.3%) | 51<br>(–43.2%) | 63<br>(–29.1%) |
| [Alianza Contra la Corrupción](https://alianzacontracorrupcion.es/) | 14 | 9<br>(–36.2%) | ***9<br>(–36.3%)*** | 9<br>(–35.1%) | 10<br>(–31.7%) | 9<br>(–36.2%) | 9<br>(–35.6%) | 11<br>(–20.7%) | 13<br>(–7.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 186 | 150<br>(–19.6%) | 126<br>(–32.6%) | 139<br>(–25.5%) | 150<br>(–19.4%) | ***112<br>(–39.6%)*** | n/a | 152<br>(–18.3%) | 164<br>(–11.8%) |
| [Anti Corruption](https://info.anti-corruption.org/) | 246 | 222<br>(–9.8%) | ***153<br>(–37.8%)*** | 219<br>(–11%) | 231<br>(–6.3%) | 156<br>(–36.7%) | 226<br>(–8.3%) | 225<br>(–8.7%) | 236<br>(–4%) |
| [Archive Genocide](https://archivegenocide.com/) | 23 | 20<br>(–13.7%) | 18<br>(–21.4%) | 18<br>(–21.3%) | 20<br>(–13%) | ***18<br>(–21.7%)*** | 20<br>(–13.6%) | 20<br>(–14.1%) | 20<br>(–12.4%) |
| [Association for Progressive Communications](https://www.apc.org/) | 52 | 44<br>(–15.3%) | ***43<br>(–18.1%)*** | 44<br>(–14.7%) | 45<br>(–13.2%) | 43<br>(–17.2%) | 45<br>(–14%) | 45<br>(–14.3%) | 45<br>(–13.7%) |
| [BBC](https://www.bbc.co.uk/) | 830 | 775<br>(–6.7%) | ***764<br>(–7.9%)*** | 787<br>(–5.2%) | n/a | 766<br>(–7.7%) | 791<br>(–4.8%) | 776<br>(–6.5%) | 824<br>(–0.8%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 103 | 85<br>(–17.3%) | ***68<br>(–34.3%)*** | 82<br>(–20.9%) | 87<br>(–15.2%) | 69<br>(–33.4%) | 84<br>(–18.4%) | 85<br>(–17.3%) | 88<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.6%) | ***32<br>(–10%)*** | 32<br>(–9.9%) | 35<br>(–2.6%) | 32<br>(–9.6%) | 34<br>(–6.1%) | 33<br>(–9.4%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 276 | 258<br>(–6.2%) | ***205<br>(–25.7%)*** | 259<br>(–6.1%) | 272<br>(–1.3%) | 207<br>(–24.9%) | 259<br>(–6.2%) | 261<br>(–5.2%) | 272<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 54<br>(–24.9%) | 53<br>(–25.1%) | 53<br>(–25.7%) | 56<br>(–21.9%) | ***53<br>(–25.7%)*** | 54<br>(–24.8%) | 54<br>(–24.4%) | 56<br>(–21.9%) |
| [CERN](https://home.cern/) | 356 | 326<br>(–8.3%) | 282<br>(–20.9%) | 326<br>(–8.4%) | n/a | ***275<br>(–22.7%)*** | 332<br>(–6.8%) | 327<br>(–8.1%) | 344<br>(–3.4%) |
| [Citizen Lab](https://citizenlab.ca/) | 134 | 124<br>(–7.7%) | 90<br>(–32.5%) | 121<br>(–9.3%) | 126<br>(–6.2%) | ***89<br>(–33.4%)*** | 123<br>(–8%) | 124<br>(–7.2%) | 128<br>(–4.6%) |
| [Codeberg](https://codeberg.org/) | 34 | 30<br>(–9.7%) | 28<br>(–17.5%) | 30<br>(–10.8%) | 31<br>(–9.3%) | ***28<br>(–18.2%)*** | 30<br>(–10.3%) | 30<br>(–9.9%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 103<br>(–16%) | ***81<br>(–34.4%)*** | 101<br>(–18.3%) | 109<br>(–11.8%) | 83<br>(–32.6%) | 105<br>(–14.6%) | 105<br>(–14.6%) | 116<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 329 | 300<br>(–8.8%) | 270<br>(–17.8%) | 287<br>(–12.6%) | n/a | ***268<br>(–18.3%)*** | 301<br>(–8.5%) | 301<br>(–8.4%) | 308<br>(–6.2%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 108<br>(–5.2%) | 86<br>(–24.1%) | 108<br>(–4.8%) | 112<br>(–1.1%) | ***85<br>(–24.8%)*** | 106<br>(–6.3%) | 108<br>(–4.5%) | 113<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 114 | 98<br>(–14.1%) | 69<br>(–39.2%) | 93<br>(–18.7%) | 101<br>(–11.6%) | ***69<br>(–39.8%)*** | 97<br>(–14.7%) | 99<br>(–12.7%) | 103<br>(–9.6%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 276 | 214<br>(–22.4%) | ***177<br>(–36.1%)*** | 210<br>(–23.9%) | 264<br>(–4.5%) | 177<br>(–35.9%) | 215<br>(–22.3%) | 216<br>(–21.9%) | 268<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–30.4%) | 15<br>(–32.2%) | 16<br>(–31.2%) | 16<br>(–29%) | ***15<br>(–32.8%)*** | 16<br>(–30.7%) | 16<br>(–30.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 254 | 174<br>(–31.6%) | 138<br>(–45.8%) | 168<br>(–34%) | n/a | ***134<br>(–47.3%)*** | n/a | 175<br>(–31%) | 183<br>(–27.9%) |
| [DLR](https://www.dlr.de/) | 561 | 524<br>(–6.5%) | 517<br>(–7.8%) | 518<br>(–7.6%) | n/a | ***512<br>(–8.7%)*** | 517<br>(–7.8%) | 518<br>(–7.5%) | 558<br>(–0.5%) |
| [dxsrc](https://dxsrc.org/) | 244 | 244<br>(0%) | 238<br>(–2.4%) | 238<br>(–2.4%) | 243<br>(–0.2%) | ***236<br>(–3.1%)*** | 244<br>(0%) | 244<br>(0%) | 263<br>(+7.8%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7647 | 7178<br>(–6.1%) | ***7034<br>(–8%)*** | 7104<br>(–7.1%) | n/a | 7092<br>(–7.2%) | 7154<br>(–6.4%) | 7185<br>(–6%) | 7206<br>(–5.8%) |
| [EDRi](https://edri.org/) | 87 | 77<br>(–11.7%) | ***56<br>(–35.2%)*** | 76<br>(–11.8%) | 79<br>(–9.1%) | 57<br>(–34.4%) | 77<br>(–11.1%) | 78<br>(–10.5%) | 81<br>(–6.4%) |
| [EFF](https://www.eff.org/) | 54 | 47<br>(–13.5%) | ***43<br>(–19.7%)*** | 46<br>(–15.1%) | 48<br>(–10.4%) | 44<br>(–18.7%) | 47<br>(–13.7%) | 47<br>(–12.7%) | 49<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.5%)*** | 192<br>(–20.1%) | 205<br>(–14.5%) | 200<br>(–16.6%) | 200<br>(–16.6%) | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 53 | 36<br>(–31.3%) | ***34<br>(–34.6%)*** | 35<br>(–34.3%) | 37<br>(–30.4%) | 34<br>(–34.6%) | 36<br>(–31.2%) | 36<br>(–30.9%) | 37<br>(–30.5%) |
| [European Green Party](https://europeangreens.eu/) | 439 | 428<br>(–2.7%) | 106<br>(–76%) | 431<br>(–1.8%) | n/a | ***104<br>(–76.4%)*** | 431<br>(–1.9%) | 427<br>(–2.8%) | 437<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 282<br>(–5.1%) | 263<br>(–11.3%) | 275<br>(–7.3%) | n/a | ***231<br>(–22%)*** | 279<br>(–6.1%) | 282<br>(–4.8%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 216 | 200<br>(–7.6%) | ***145<br>(–32.7%)*** | 197<br>(–8.9%) | 205<br>(–5.2%) | 146<br>(–32.5%) | 202<br>(–6.3%) | 200<br>(–7.2%) | 210<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 154 | 97<br>(–37.1%) | ***87<br>(–43.7%)*** | 96<br>(–37.9%) | n/a | 88<br>(–43%) | 96<br>(–37.4%) | 96<br>(–37.5%) | 100<br>(–35.1%) |
| [FAZ](https://www.faz.net/aktuell/) | 1474 | 1353<br>(–8.2%) | ***1246<br>(–15.4%)*** | 1405<br>(–4.7%) | n/a | 1251<br>(–15.1%) | n/a | 1416<br>(–4%) | 1423<br>(–3.5%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 949 | 805<br>(–15.2%) | ***696<br>(–26.7%)*** | 818<br>(–13.9%) | n/a | 734<br>(–22.7%) | 792<br>(–16.6%) | 825<br>(–13.1%) | 825<br>(–13.1%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 124 | 114<br>(–8.4%) | 93<br>(–25.5%) | 113<br>(–9%) | 117<br>(–5.9%) | ***69<br>(–44.2%)*** | 115<br>(–7.2%) | 115<br>(–7.2%) | 120<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***58<br>(–19.1%)*** | 63<br>(–11.3%) | 68<br>(–5.1%) | 59<br>(–18%) | 65<br>(–9.4%) | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 188 | 130<br>(–30.8%) | ***56<br>(–69.9%)*** | 127<br>(–32.2%) | 132<br>(–29.6%) | 56<br>(–69.9%) | 131<br>(–30%) | 130<br>(–30.6%) | 138<br>(–26.6%) |
| [Front-End Social](https://front-end.social/) | 37 | 33<br>(–9.2%) | 33<br>(–9.3%) | 34<br>(–6.1%) | 35<br>(–4.4%) | ***33<br>(–9.6%)*** | 35<br>(–5.5%) | 34<br>(–8.3%) | 35<br>(–4.2%) |
| [Gaza Genocide Center](https://www.gazagenocide.org/) | 114 | 105<br>(–7.5%) | 104<br>(–8.4%) | 106<br>(–7.2%) | 107<br>(–6.3%) | ***104<br>(–8.9%)*** | 105<br>(–7.5%) | 106<br>(–7.2%) | 113<br>(–1%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***10<br>(–30.6%)*** | 11<br>(–22.6%) | 12<br>(–18.1%) | 10<br>(–30.4%) | 12<br>(–19.2%) | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [GIGW](https://guidelines.india.gov.in/) | 117 | 85<br>(–27%) | 61<br>(–47.9%) | 84<br>(–28%) | 88<br>(–24.8%) | ***61<br>(–48.1%)*** | 86<br>(–26.7%) | 87<br>(–25.5%) | 95<br>(–18.4%) |
| [Ground News](https://ground.news/) | 2770 | 2597<br>(–6.3%) | ***2511<br>(–9.4%)*** | 2600<br>(–6.2%) | n/a | 2533<br>(–8.6%) | 2609<br>(–5.8%) | 2601<br>(–6.1%) | 2755<br>(–0.6%) |
| [heise online](https://www.heise.de/) | 899 | 877<br>(–2.4%) | ***855<br>(–4.9%)*** | 878<br>(–2.4%) | n/a | 861<br>(–4.3%) | 861<br>(–4.2%) | 880<br>(–2.2%) | 883<br>(–1.8%) |
| [Hiperderecho](https://hiperderecho.org/) | 64 | 57<br>(–11.5%) | 33<br>(–48%) | 57<br>(–11.5%) | 59<br>(–7.7%) | ***33<br>(–48.2%)*** | 59<br>(–8.7%) | 57<br>(–10.7%) | 62<br>(–3%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 402 | 367<br>(–8.6%) | ***314<br>(–21.7%)*** | 360<br>(–10.3%) | n/a | 317<br>(–21.2%) | 369<br>(–8.2%) | 371<br>(–7.6%) | 380<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | ***119<br>(–3.3%)*** | 119<br>(–3.3%) | 121<br>(–1.3%) | 119<br>(–3.1%) | 121<br>(–1.6%) | 119<br>(–2.8%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.3%) | 151<br>(–0.4%) | 151<br>(–0.3%) | 151<br>(–0.3%) | ***151<br>(–0.4%)*** | 151<br>(–0.3%) | 151<br>(–0.2%) | 158<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 283 | 236<br>(–16.4%) | 225<br>(–20.2%) | 238<br>(–15.7%) | 243<br>(–13.9%) | ***224<br>(–20.6%)*** | 238<br>(–15.8%) | 240<br>(–15%) | 244<br>(–13.8%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.6%) | ***31<br>(–62.3%)*** | 33<br>(–60.1%) | 35<br>(–58.1%) | 32<br>(–61.8%) | 33<br>(–60%) | 34<br>(–59.6%) | 35<br>(–58.4%) |
| [Igalia](https://www.igalia.com/) | 50 | 38<br>(–22.8%) | 38<br>(–24.1%) | 38<br>(–24.5%) | 39<br>(–21.5%) | ***37<br>(–24.6%)*** | 38<br>(–23.4%) | 39<br>(–22.5%) | 40<br>(–20.3%) |
| [iLaw](https://www.ilaw.or.th/) | 414 | 359<br>(–13.4%) | 310<br>(–25%) | 347<br>(–16.1%) | n/a | ***295<br>(–28.6%)*** | 354<br>(–14.5%) | 363<br>(–12.3%) | 397<br>(–4.2%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2622 | 2602<br>(–0.7%) | 449<br>(–82.9%) | 2613<br>(–0.3%) | n/a | ***441<br>(–83.2%)*** | 2604<br>(–0.7%) | 2605<br>(–0.6%) | 2615<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 669 | 641<br>(–4.2%) | 579<br>(–13.5%) | 640<br>(–4.3%) | n/a | ***484<br>(–27.7%)*** | 642<br>(–4%) | 641<br>(–4.1%) | 646<br>(–3.4%) |
| [inkyfada](https://inkyfada.com/fr/) | 294 | 242<br>(–17.7%) | ***182<br>(–37.9%)*** | 240<br>(–18.5%) | n/a | 185<br>(–37.1%) | 240<br>(–18.3%) | 246<br>(–16.2%) | 262<br>(–10.9%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 135<br>(–10.2%) | ***119<br>(–21.2%)*** | 132<br>(–12.7%) | 142<br>(–6%) | 119<br>(–21%) | 136<br>(–10%) | 138<br>(–8.9%) | 144<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 138 | 78<br>(–43.3%) | ***74<br>(–46%)*** | 79<br>(–42.9%) | 82<br>(–40.8%) | 76<br>(–44.9%) | 80<br>(–42.1%) | 78<br>(–43.1%) | 81<br>(–41.1%) |
| [ITWeb](https://www.itweb.co.za/) | 326 | 295<br>(–9.7%) | ***188<br>(–42.4%)*** | 302<br>(–7.5%) | n/a | 196<br>(–39.8%) | 300<br>(–8%) | 299<br>(–8.3%) | 304<br>(–6.7%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 342<br>(–17.3%) | 176<br>(–57.5%) | 345<br>(–16.5%) | n/a | ***166<br>(–59.9%)*** | 346<br>(–16.3%) | 342<br>(–17.3%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 118 | 109<br>(–7.9%) | 103<br>(–12.8%) | 106<br>(–10.2%) | 110<br>(–6.6%) | ***102<br>(–13.8%)*** | 107<br>(–9.2%) | 112<br>(–5.3%) | 116<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | 45<br>(–13.1%) | 48<br>(–6.9%) | 51<br>(–0.8%) | ***44<br>(–14.5%)*** | 51<br>(–0.6%) | 50<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 155 | 117<br>(–24.7%) | 97<br>(–37.4%) | 118<br>(–24.3%) | 124<br>(–20%) | ***95<br>(–38.6%)*** | 117<br>(–24.3%) | 125<br>(–19.3%) | 148<br>(–4.4%) |
| [KICTANet](https://www.kictanet.or.ke/) | 1010 | 961<br>(–4.9%) | 931<br>(–7.9%) | 960<br>(–5%) | n/a | ***921<br>(–8.9%)*** | 963<br>(–4.6%) | 959<br>(–5%) | 987<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 203 | 165<br>(–18.7%) | ***133<br>(–34.2%)*** | 169<br>(–16.8%) | 185<br>(–9%) | 136<br>(–33.2%) | 176<br>(–13.5%) | 167<br>(–17.7%) | 191<br>(–6.1%) |
| [KoRo](https://www.koro.com/) | 1092 | 1041<br>(–4.7%) | ***1031<br>(–5.6%)*** | 1048<br>(–4.1%) | n/a | 1034<br>(–5.3%) | 1053<br>(–3.6%) | 1051<br>(–3.8%) | 1066<br>(–2.4%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 85 | 73<br>(–14.4%) | 26<br>(–69.1%) | 73<br>(–14.1%) | 42<br>(–50.8%) | ***25<br>(–70.6%)*** | 70<br>(–17.9%) | 74<br>(–13.2%) | 78<br>(–8.8%) |
| [Ladybird](https://ladybird.org/) | 39 | 36<br>(–6.4%) | ***35<br>(–9%)*** | 36<br>(–8%) | 36<br>(–6%) | 36<br>(–8.4%) | 36<br>(–6.5%) | 36<br>(–6.2%) | 37<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 731 | 693<br>(–5.3%) | 674<br>(–7.9%) | 689<br>(–5.8%) | n/a | ***668<br>(–8.6%)*** | 697<br>(–4.7%) | 696<br>(–4.9%) | 720<br>(–1.5%) |
| [Legal Resources Centre](https://lrc.org.za/) | 263 | 255<br>(–3.3%) | 216<br>(–17.8%) | 252<br>(–4.4%) | 259<br>(–1.7%) | ***208<br>(–21%)*** | 256<br>(–2.6%) | 255<br>(–3.2%) | 261<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 9<br>(–45.8%) | ***9<br>(–47.6%)*** | 9<br>(–46.3%) | 10<br>(–42.7%) | 9<br>(–47%) | 9<br>(–45.8%) | 10<br>(–40.3%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 171 | 140<br>(–18.2%) | ***65<br>(–62.1%)*** | 136<br>(–20.2%) | 143<br>(–16.3%) | 114<br>(–33.3%) | 139<br>(–18.5%) | 142<br>(–17%) | 148<br>(–13.4%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 33<br>(–9.3%) | 33<br>(–9.4%) | 34<br>(–6.1%) | 35<br>(–4.4%) | ***33<br>(–9.7%)*** | 34<br>(–5.5%) | 33<br>(–8.3%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 115 | 67<br>(–41.7%) | 67<br>(–41.9%) | 66<br>(–42.6%) | 70<br>(–39.1%) | ***66<br>(–42.7%)*** | 67<br>(–41.5%) | 67<br>(–41.5%) | 70<br>(–39.4%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 348 | 300<br>(–13.6%) | 264<br>(–24.1%) | 305<br>(–12.5%) | n/a | ***220<br>(–36.8%)*** | 278<br>(–20%) | 306<br>(–12.1%) | 306<br>(–12%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 339 | 301<br>(–11.2%) | 256<br>(–24.5%) | 281<br>(–17.1%) | n/a | ***248<br>(–26.9%)*** | 297<br>(–12.4%) | 303<br>(–10.7%) | 315<br>(–7.1%) |
| [Meduza](https://meduza.io/en) | 173 | 143<br>(–17.2%) | 141<br>(–18.3%) | 143<br>(–17.2%) | n/a | ***141<br>(–18.3%)*** | 142<br>(–17.6%) | 144<br>(–16.6%) | 171<br>(–0.8%) |
| [Mistral AI](https://mistral.ai/) | 295 | 280<br>(–5.2%) | 212<br>(–27.9%) | 282<br>(–4.4%) | n/a | ***199<br>(–32.5%)*** | 274<br>(–7.2%) | 284<br>(–3.7%) | 291<br>(–1.1%) |
| [Mondoweiss](https://mondoweiss.net/) | 127 | 112<br>(–12.4%) | 91<br>(–28.2%) | 105<br>(–17.2%) | 113<br>(–11%) | ***91<br>(–28.3%)*** | 113<br>(–11.6%) | 112<br>(–12%) | 116<br>(–9.2%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 36<br>(–24.2%) | 33<br>(–31.4%) | 33<br>(–30.3%) | 37<br>(–22.1%) | ***32<br>(–31.7%)*** | 36<br>(–25.1%) | 35<br>(–25.5%) | 37<br>(–22.8%) |
| [netzpolitik.org](https://netzpolitik.org/) | 343 | 306<br>(–10.7%) | 261<br>(–24%) | 304<br>(–11.4%) | n/a | ***258<br>(–24.8%)*** | 312<br>(–8.9%) | 307<br>(–10.4%) | 320<br>(–6.5%) |
| [Nextcloud](https://nextcloud.com/) | 238 | 196<br>(–17.6%) | ***174<br>(–27.1%)*** | 193<br>(–18.8%) | 203<br>(–14.6%) | 174<br>(–27%) | 197<br>(–17.3%) | 201<br>(–15.4%) | 215<br>(–9.8%) |
| [Nikkei](https://www.nikkei.com/) | 688 | 641<br>(–6.8%) | ***608<br>(–11.6%)*** | 627<br>(–8.8%) | n/a | 623<br>(–9.5%) | 665<br>(–3.3%) | 643<br>(–6.5%) | 679<br>(–1.3%) |
| [noyb](https://noyb.eu/en) | 47 | 35<br>(–25.2%) | ***34<br>(–27.3%)*** | 34<br>(–26.7%) | 36<br>(–23.5%) | 34<br>(–27.2%) | 35<br>(–25.1%) | 35<br>(–25.2%) | 36<br>(–23.8%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 125 | 115<br>(–8.3%) | 68<br>(–45.8%) | 113<br>(–9.1%) | 118<br>(–5.8%) | ***65<br>(–48.1%)*** | 116<br>(–7.2%) | 115<br>(–7.6%) | 121<br>(–2.8%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 366 | 354<br>(–3.4%) | 121<br>(–66.9%) | 355<br>(–3.1%) | n/a | ***115<br>(–68.7%)*** | 360<br>(–1.7%) | 354<br>(–3.3%) | 364<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 97<br>(–11.2%) | ***59<br>(–46.5%)*** | 99<br>(–9.5%) | 102<br>(–7.2%) | 59<br>(–46.5%) | 100<br>(–8.6%) | 98<br>(–10.9%) | 104<br>(–5.1%) |
| [OpenMedia](https://openmedia.org/) | 67 | 58<br>(–13.2%) | ***55<br>(–18.1%)*** | 58<br>(–14.4%) | 59<br>(–12%) | 57<br>(–15.2%) | 59<br>(–12.8%) | 59<br>(–12.7%) | 59<br>(–12%) |
| [Opera](https://www.opera.com/) | 193 | 137<br>(–29%) | ***89<br>(–53.8%)*** | 140<br>(–27.5%) | 143<br>(–26%) | 90<br>(–53.3%) | 141<br>(–27%) | 138<br>(–28.5%) | 143<br>(–26%) |
| [OZeWAI](https://ozewai.org/) | 148 | 137<br>(–7.8%) | 87<br>(–41.7%) | 136<br>(–8.3%) | 142<br>(–4.6%) | ***81<br>(–45.4%)*** | 140<br>(–5.4%) | 137<br>(–7.6%) | 145<br>(–2.1%) |
| [Página 12](https://www.pagina12.com.ar/) | 895 | 855<br>(–4.5%) | 808<br>(–9.7%) | 837<br>(–6.4%) | n/a | ***804<br>(–10.2%)*** | 842<br>(–5.9%) | 842<br>(–5.9%) | 888<br>(–0.7%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 414 | 337<br>(–18.6%) | ***294<br>(–28.9%)*** | 328<br>(–20.7%) | n/a | 296<br>(–28.4%) | 341<br>(–17.7%) | 340<br>(–17.8%) | 389<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 139 | 114<br>(–17.9%) | 107<br>(–23.3%) | 111<br>(–20.3%) | 120<br>(–13.4%) | ***106<br>(–23.9%)*** | 114<br>(–18.2%) | 117<br>(–15.6%) | 136<br>(–2.1%) |
| [Piccalilli](https://piccalil.li/) | 83 | 78<br>(–5.7%) | 70<br>(–15.7%) | 78<br>(–5.3%) | 80<br>(–3%) | ***67<br>(–19%)*** | 77<br>(–6.4%) | 79<br>(–4.8%) | 81<br>(–2.5%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–28%) | ***47<br>(–43.8%)*** | 60<br>(–28.4%) | 62<br>(–25%) | 48<br>(–42%) | 58<br>(–30.6%) | 62<br>(–25.6%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 451 | 406<br>(–10.1%) | 398<br>(–11.9%) | 408<br>(–9.6%) | n/a | ***393<br>(–12.8%)*** | 410<br>(–9.2%) | 414<br>(–8.3%) | 443<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 259 | 165<br>(–36.3%) | ***71<br>(–72.7%)*** | 163<br>(–37%) | 166<br>(–35.9%) | 163<br>(–37.1%) | 164<br>(–36.6%) | 166<br>(–35.9%) | 167<br>(–35.4%) |
| [Qiita](https://qiita.com/) | 416 | 395<br>(–4.8%) | ***346<br>(–16.7%)*** | 402<br>(–3.3%) | n/a | 348<br>(–16.3%) | 399<br>(–4.1%) | 398<br>(–4.2%) | 408<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | 22<br>(–41.2%) | 31<br>(–16.4%) | 32<br>(–13.5%) | ***22<br>(–41.7%)*** | 28<br>(–24.1%) | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 127 | 112<br>(–11.7%) | ***106<br>(–16.3%)*** | 112<br>(–11.6%) | 125<br>(–1.1%) | 107<br>(–15.9%) | 111<br>(–12.3%) | 113<br>(–11.3%) | 126<br>(–1.1%) |
| [R3D](https://r3d.mx/) | 311 | 299<br>(–4%) | 109<br>(–65.1%) | 301<br>(–3.2%) | n/a | ***108<br>(–65.3%)*** | 303<br>(–2.5%) | 299<br>(–3.9%) | 307<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 790 | 728<br>(–7.8%) | 456<br>(–42.3%) | 733<br>(–7.2%) | n/a | ***454<br>(–42.5%)*** | 725<br>(–8.2%) | 737<br>(–6.7%) | 762<br>(–3.6%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 64<br>(–9.1%) | 44<br>(–38.2%) | 65<br>(–8.2%) | 66<br>(–6.6%) | ***43<br>(–39.2%)*** | 66<br>(–7.4%) | 65<br>(–8.1%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 115 | 104<br>(–9.3%) | 97<br>(–15.4%) | 103<br>(–9.9%) | 107<br>(–7.1%) | ***95<br>(–16.9%)*** | 104<br>(–9.4%) | 104<br>(–9.3%) | 106<br>(–7.3%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 164<br>(–10.3%) | 141<br>(–22.9%) | 156<br>(–14.7%) | 171<br>(–6.6%) | ***140<br>(–23.7%)*** | 165<br>(–9.8%) | 166<br>(–9.3%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32.2%) | 84<br>(–37.5%) | 90<br>(–32.4%) | 93<br>(–30.7%) | ***83<br>(–37.8%)*** | 91<br>(–32.2%) | 91<br>(–32.2%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 813 | 659<br>(–18.9%) | 633<br>(–22.2%) | 653<br>(–19.6%) | n/a | ***632<br>(–22.2%)*** | 651<br>(–19.8%) | 657<br>(–19.2%) | 791<br>(–2.6%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.9%) | ***30<br>(–11.1%)*** | 31<br>(–10.2%) | 32<br>(–7.3%) | 30<br>(–11%) | 31<br>(–10.3%) | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 22 | 19<br>(–14%) | 18<br>(–16%) | 19<br>(–15%) | 19<br>(–11.6%) | ***18<br>(–16.1%)*** | 19<br>(–13.9%) | 19<br>(–14.2%) | 19<br>(–11.2%) |
| [SFLC.in](https://sflc.in/) | 167 | 158<br>(–5.1%) | 129<br>(–22.6%) | 156<br>(–6.2%) | 163<br>(–1.8%) | ***128<br>(–23.3%)*** | 161<br>(–3.1%) | 159<br>(–4.3%) | 164<br>(–1.4%) |
| [SitePoint](https://www.sitepoint.com/) | 223 | 211<br>(–5.5%) | ***199<br>(–10.9%)*** | 213<br>(–4.8%) | 214<br>(–4.2%) | 201<br>(–10.2%) | 210<br>(–6.2%) | 213<br>(–4.7%) | 222<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 323 | 321<br>(–0.8%) | 310<br>(–4.1%) | 322<br>(–0.5%) | n/a | ***309<br>(–4.4%)*** | 322<br>(–0.2%) | 321<br>(–0.8%) | 323<br>(0%) |
| [SMEX](https://smex.org/) | 190 | 179<br>(–5.7%) | 136<br>(–28.3%) | 178<br>(–6.3%) | 185<br>(–2.8%) | ***133<br>(–29.9%)*** | 180<br>(–5%) | 180<br>(–5.1%) | 187<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 362 | 331<br>(–8.5%) | 240<br>(–33.6%) | 340<br>(–5.9%) | n/a | ***204<br>(–43.7%)*** | 343<br>(–5.2%) | 333<br>(–8%) | 356<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 61 | 43<br>(–28.8%) | ***41<br>(–32.4%)*** | 42<br>(–30.6%) | 44<br>(–27.5%) | 41<br>(–31.8%) | 43<br>(–28.9%) | 43<br>(–28.5%) | 44<br>(–27.5%) |
| [TAZ](https://taz.de/) | 390 | 330<br>(–15.4%) | ***299<br>(–23.2%)*** | 323<br>(–17.3%) | n/a | 324<br>(–16.9%) | 340<br>(–13%) | 342<br>(–12.4%) | 364<br>(–6.8%) |
| [TEDIC](https://www.tedic.org/) | 100 | 82<br>(–17.5%) | ***49<br>(–50.9%)*** | 80<br>(–19.9%) | 84<br>(–15.9%) | 50<br>(–50%) | 83<br>(–16.6%) | 84<br>(–15.8%) | 90<br>(–10%) |
| [TetraLogical](https://tetralogical.com/) | 95 | 87<br>(–8.3%) | 85<br>(–10.4%) | 88<br>(–6.9%) | 89<br>(–6.5%) | ***85<br>(–10.6%)*** | 86<br>(–9.5%) | 88<br>(–6.7%) | 89<br>(–6.4%) |
| [The Daily Star](https://www.thedailystar.net/) | 282 | 222<br>(–21.4%) | 214<br>(–24%) | 223<br>(–20.9%) | 227<br>(–19.4%) | ***214<br>(–24%)*** | 222<br>(–21.2%) | 225<br>(–20.1%) | 227<br>(–19.5%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 372 | 344<br>(–7.5%) | ***329<br>(–11.4%)*** | 343<br>(–7.7%) | n/a | 332<br>(–10.8%) | 347<br>(–6.7%) | 343<br>(–7.6%) | 368<br>(–1.1%) |
| [The Left](https://left.eu/) | 168 | 141<br>(–15.9%) | ***126<br>(–25.2%)*** | 141<br>(–16.3%) | 151<br>(–10.1%) | 127<br>(–24.5%) | 143<br>(–14.8%) | 143<br>(–14.8%) | 155<br>(–7.9%) |
| [The Register](https://www.theregister.com/) | 1109 | 832<br>(–24.9%) | ***759<br>(–31.6%)*** | 823<br>(–25.7%) | n/a | 775<br>(–30.1%) | 837<br>(–24.5%) | 846<br>(–23.7%) | 891<br>(–19.6%) |
| [The Spinoff](https://thespinoff.co.nz/) | 479 | 461<br>(–3.7%) | ***419<br>(–12.5%)*** | 467<br>(–2.4%) | n/a | 432<br>(–9.8%) | 467<br>(–2.5%) | 469<br>(–2%) | 473<br>(–1.2%) |
| [Threema](https://threema.com/en) | 693 | 464<br>(–33%) | ***348<br>(–49.8%)*** | 418<br>(–39.7%) | n/a | 351<br>(–49.4%) | 416<br>(–40%) | 384<br>(–44.7%) | 367<br>(–47.1%) |
| [Toss Tech](https://toss.tech/) | 333 | 323<br>(–3.1%) | 319<br>(–4.2%) | 322<br>(–3.4%) | 324<br>(–2.8%) | ***319<br>(–4.2%)*** | 322<br>(–3.4%) | 321<br>(–3.7%) | 331<br>(–0.5%) |
| [TPGi](https://www.tpgi.com/) | 393 | 345<br>(–12.1%) | 326<br>(–17%) | 349<br>(–11.2%) | n/a | ***283<br>(–27.9%)*** | 355<br>(–9.7%) | 359<br>(–8.6%) | 383<br>(–2.3%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | 56<br>(–5.8%) | 56<br>(–5.1%) | 57<br>(–3.3%) | ***55<br>(–6.2%)*** | 56<br>(–4.9%) | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 78<br>(–4.6%) | 77<br>(–6.1%) | 77<br>(–5.9%) | 80<br>(–3.3%) | ***76<br>(–7.3%)*** | 79<br>(–4.3%) | 79<br>(–4.4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 266 | 248<br>(–6.8%) | ***242<br>(–9%)*** | 250<br>(–5.8%) | 257<br>(–3.4%) | 243<br>(–8.5%) | 247<br>(–7%) | 250<br>(–5.9%) | 256<br>(–3.6%) |
| [United Nations](https://www.un.org/en/) | 160 | 134<br>(–16.6%) | 119<br>(–26.1%) | 125<br>(–21.8%) | 129<br>(–19.6%) | ***88<br>(–45.1%)*** | 130<br>(–19%) | 134<br>(–16.7%) | 140<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 67<br>(–15.3%) | ***61<br>(–22.7%)*** | 65<br>(–17.7%) | 69<br>(–12.4%) | 62<br>(–22.2%) | n/a | 68<br>(–13.8%) | 71<br>(–10.8%) |
| [W3C](https://www.w3.org/) | 49 | 38<br>(–23.3%) | ***36<br>(–28%)*** | 36<br>(–27.8%) | 39<br>(–21.9%) | 36<br>(–27.9%) | 38<br>(–23.3%) | 38<br>(–23.2%) | 41<br>(–18%) |
| [Who Funds My Rep](https://whofundsmyrep.com/) | 32 | 27<br>(–14.2%) | 27<br>(–14.5%) | 28<br>(–12.8%) | 29<br>(–10.7%) | ***27<br>(–14.9%)*** | 28<br>(–14.1%) | 28<br>(–12.1%) | 28<br>(–11.7%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 234 | 213<br>(–8.7%) | ***164<br>(–29.7%)*** | 207<br>(–11.3%) | 219<br>(–6.2%) | 168<br>(–27.9%) | 216<br>(–7.5%) | 214<br>(–8.2%) | 225<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 252 | 237<br>(–6.1%) | 221<br>(–12.4%) | 229<br>(–9.2%) | 240<br>(–4.7%) | ***220<br>(–12.8%)*** | 238<br>(–5.9%) | 237<br>(–6.2%) | 241<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 233 | 189<br>(–18.8%) | ***158<br>(–32%)*** | 187<br>(–19.7%) | 201<br>(–13.5%) | 158<br>(–32%) | 191<br>(–17.8%) | 199<br>(–14.3%) | 216<br>(–7.2%) |
| [Yle](https://yle.fi/) | 521 | 472<br>(–9.4%) | 427<br>(–17.9%) | 474<br>(–9%) | n/a | ***422<br>(–19%)*** | 475<br>(–8.7%) | 470<br>(–9.8%) | 516<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 350 | 322<br>(–8%) | ***289<br>(–17.3%)*** | 323<br>(–7.7%) | n/a | 292<br>(–16.6%) | 329<br>(–6%) | 323<br>(–7.6%) | 348<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 79 | 53<br>(–32.2%) | ***50<br>(–36.7%)*** | 53<br>(–33%) | 56<br>(–28.7%) | 51<br>(–34.6%) | 54<br>(–31.8%) | 56<br>(–29%) | 56<br>(–28.2%) |
| [稀土掘金](https://juejin.cn/) | 76 | 64<br>(–15.8%) | ***58<br>(–23.6%)*** | 64<br>(–15.2%) | 71<br>(–6.1%) | 64<br>(–15.8%) | 64<br>(–16.3%) | 64<br>(–15.1%) | 73<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 143/143 | 143/143 | 143/143 | 95/143 | 143/143 | 139/143 | 143/143 | 143/143 |
| **Average processing time** |  | 25 ms | 40 ms | 78 ms | 919 ms<br>(estimate) | 127 ms | ***6.2 ms*** | 6.8 ms | 89 ms |
| **Median processing time** |  | 13 ms | 21 ms | 43 ms | 794 ms<br>(estimate) | 73 ms | ***3.7 ms*** | ***3.8 ms*** | 30 ms |
| **Average result (KB)** | 341 | 307<br>(–10.1%) | 259<br>(–24%) | 305<br>(–10.5%) | 331<br>(–3%) | ***259<br>(–24.2%)*** | 309<br>(–9.5%) | 308<br>(–9.6%) | 320<br>(–6.1%) |

Benchmarks last updated: Dec 29, 2026 (Node.js 26.15.1, macOS 27.2.1, Apple M4)
<!-- End auto-generated -->

## Notes

* Bugs: Minification bugs are generally tolerated, even if they slightly advantage a minifier. They’re usually not dealt with specifically unless they’re a _major_ advantage, or it’s relevant to explain the configuration or results of a minifier.
  - It’s strongly advised to test the output of older and not regularly maintained minifiers.
* Minifiers:
  - @swc/html and HTML Minifier Terser run without their most aggressive whitespace options (`collapseWhitespaces: 'all'` and `collapseInlineTagWhitespace`, respectively), as these remove whitespace between inline elements, fusing words (e.g., `and <a>videos</a> and` becomes `and<a>videos</a>and`). (HTML Minifier’s `collapseInlineTagWhitespace` is enabled, as it doesn’t have this issue.)
  - HTML Minifier, HTML Minifier Terser, and htmlnano offer to remove empty elements (`removeEmptyElements`). The option is enabled for HTML Minifier and htmlnano, but not for HTML Minifier Terser, as it also removes custom elements and elements with IDs. This can break pages, and would give HTML Minifier Terser a significant unfair advantage, reducing its output by about five additional percentage points. Otherwise, HTML Minifier Terser’s options are enabled even when they contain bugs that benefit its results (for example, with whitespace around newer inline elements, unquoted attribute values, and modern CSS; last confirmed Dec 29, 2026).
  - htmlcompressor.com incorrectly converts no-break spaces to spaces which can give an impression of greater effectiveness (last confirmed Apr 4, 2026).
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