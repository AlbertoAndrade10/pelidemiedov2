const centerBuitres = new Proxy({"src":"/_astro/DiscoBuitres.CEVacqIO.webp","width":1255,"height":1080,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/DiscoBuitres.webp";
							}
							
							return target[name];
						}
					});

export { centerBuitres as c };
