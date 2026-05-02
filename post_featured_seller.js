<script>
const MINHA_URL_BITRIX = 'KEY REMOVED FOR SECURITY';

function enviarParaBitrix(idFuncionario, linkImagem, largura, altura, event) {
    if (event) event.preventDefault();

    console.log('Iniciando postagem para o ID:', idFuncionario);

    const payload = {
        POST_MESSAGE: `[IMG WIDTH=${largura} HEIGHT=${altura}]${linkImagem}[/IMG]`,
        DEST: ['UA', 'U' + idFuncionario]
    };

    fetch(MINHA_URL_BITRIX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
        if (data.result) {
            alert('✅ Parabéns enviado com sucesso!');
        } else {
            alert('❌ Erro no Bitrix: ' + (data.error_description || data.error));
            console.log('Detalhes do erro:', data);
        }
    })
    .catch(error => {
        alert('❌ Erro de conexão. Verifique a internet ou o Webhook.');
        console.error('Erro de rede:', error);
    });
}

document.addEventListener('click', function(e) {
    const idClicado = e.target.closest('[id]') ? e.target.closest('[id]').id : '';

 
    // BOTÕES DO ALANA
    if (idClicado === 'botao-alana-1') {
        enviarParaBitrix(89962, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/49d9e6540d5117a7f7d9de2d2c99978c/showFile?&token=qnkn9el9z3f2', 703, 813, e);
    }
    if (idClicado === 'botao-alana-2') {
        enviarParaBitrix(89962, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/2273da125253a48a854267c31c05d583/showFile?&token=06gqriejsidj', 703, 813, e);
    }
    if (idClicado === 'botao-alana-3') {
        enviarParaBitrix(89962, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/06471775221ee8bca33e2b259a5f8eaf/showFile?&token=xigdouqebj6m', 703, 813, e);
    }

   
    // BOTÕES DO STHEFANYGARJONI
    if (idClicado === 'botao-sthefanygarjoni-1') {
        enviarParaBitrix(78052, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/62252b2e77fd28ced31e6e70d9581b72/showFile?&token=ijl3x2ztavpt', 703, 813, e);
    }
    if (idClicado === 'botao-sthefanygarjoni-2') {
        enviarParaBitrix(78052, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/5c919b6d0fcc254273b0554c20c9efd5/showFile?&token=mdl8u91vd3wm', 703, 813, e);
    }
    if (idClicado === 'botao-sthefanygarjoni-3') {
        enviarParaBitrix(78052, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/6ffaf9156714cd9b8ad65d77842d7508/showFile?&token=q2vv06i0pldx', 703, 813, e);
    }

    // BOTÕES DO YASMINAMBRUSTER
    if (idClicado === 'botao-yasminambruster-1') {
        enviarParaBitrix(56816, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/a933b1f31fcdb5bb5186ff5add4a27c8/showFile?&token=4jf59ib1njj3', 703, 813, e);
    }
    if (idClicado === 'botao-yasminambruster-2') {
        enviarParaBitrix(56816, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/c628ad9858be07427a255f09cc15163c/showFile?&token=hrbmkttdh3q4', 703, 813, e);
    }
    if (idClicado === 'botao-yasminambruster-3') {
        enviarParaBitrix(56816, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/d9e89a5abbe2dfe9d59f8c3da5b19c68/showFile?&token=7byx1u0kdgxn', 703, 813, e);
    }

    // BOTÕES DO BEATRIZMENDES
    if (idClicado === 'botao-beatrizmendes-1') {
        enviarParaBitrix(6149, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/bee0533dc983fc80af9cdb092008dfcc/showFile?&token=bx5d8baxgz6a', 703, 813, e);
    }
    if (idClicado === 'botao-beatrizmendes-2') {
        enviarParaBitrix(6149, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/1e1896ceefb328d5a5f31f8887781759/showFile?&token=bivm3gmnxm6z', 703, 813, e);
    }
    if (idClicado === 'botao-beatrizmendes-3') {
        enviarParaBitrix(6149, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/4a3e60ebaf15e5579ea78d839c9af472/showFile?&token=dnxs9zo0rqax', 703, 813, e);
    }

    // BOTÕES DO NETOSANCHES
    if (idClicado === 'botao-netosanches-1') {
        enviarParaBitrix(32748, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/b73f6280bb17adf1f265a483b573eab5/showFile?&token=hq6e0bzwd29d', 703, 813, e);
    }
    if (idClicado === 'botao-netosanches-2') {
        enviarParaBitrix(32748, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/44ed12d97011cc698a530cfaf7f2bf85/showFile?&token=ecdz4hzj6yu5', 703, 813, e);
    }
    if (idClicado === 'botao-netosanches-3') {
        enviarParaBitrix(32748, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/47f8c68016d10359ae1722220f641db7/showFile?&token=4cpv9m0un5yx', 703, 813, e);
    }

    // BOTÕES DO EVELYCARVALHO
    if (idClicado === 'botao-evelycarvalho-1') {
        enviarParaBitrix(98674, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/ff06802e18f0cc63b1c2fdad5b752445/showFile?&token=933jatu4biw6', 703, 813, e);
    }
    if (idClicado === 'botao-evelycarvalho-2') {
        enviarParaBitrix(98674, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/e80c3d734f28e3fa199480d71dd30ea7/showFile?&token=4g2ylgh2lxc6', 703, 813, e);
    }
    if (idClicado === 'botao-evelycarvalho-3') {
        enviarParaBitrix(98674, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/f0d0e87ee1b0ed859969cd751ccdbd4f/showFile?&token=dktre8pvm0o4', 703, 813, e);
    }

    // BOTÕES DO EMANUELELEATTI
    if (idClicado === 'botao-emanueleleatti-1') {
        enviarParaBitrix(80896, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/7ea91ef0a19a1f2c5d1151132559457d/showFile?&token=5hos6728pt5c', 703, 813, e);
    }
    if (idClicado === 'botao-emanueleleatti-2') {
        enviarParaBitrix(80896, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/485896630ed830f2147814b91815f915/showFile?&token=lrm8uzl6phgm', 703, 813, e);
    }
    if (idClicado === 'botao-emanueleleatti-3') {
        enviarParaBitrix(80896, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/e287bb4d8d21394ce1afba9260f5935a/showFile?&token=ohz6exgl9kkg', 703, 813, e);
    }

    // BOTÕES DO VERONICAVICENTE
    if (idClicado === 'botao-veronicavicente-1') {
        enviarParaBitrix(78048, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/4300d7e58936390af636dd272d1ec928/showFile?&token=nk4zqp34f22p', 703, 813, e);
    }
    if (idClicado === 'botao-veronicavicente-2') {
        enviarParaBitrix(78048, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/cccaff73bee14fbc28b61ab1285a82d4/showFile?&token=f4sscxkm6ld3', 703, 813, e);
    }
    if (idClicado === 'botao-veronicavicente-3') {
        enviarParaBitrix(78048, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/9c1c6847fef568563a8a8ec69b010982/showFile?&token=q89yln6zujak', 703, 813, e);
    }

    // BOTÕES DO EVELYNKAROLINE
    if (idClicado === 'botao-evelynkaroline-1') {
        enviarParaBitrix(59452, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/cddec0a5823f8347a2b6c5ba8f837e89/showFile?&token=pk13efi6pzm5', 703, 813, e);
    }
    if (idClicado === 'botao-evelynkaroline-2') {
        enviarParaBitrix(59452, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/0f001965e084aabb1df3796cdf417e7e/showFile?&token=aegzo3zv69uy', 703, 813, e);
    }
    if (idClicado === 'botao-evelynkaroline-3') {
        enviarParaBitrix(59452, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/833c9c4d076de3820477cd27bd9b4c8b/showFile?&token=xu74b8dsh7a1', 703, 813, e);
    }

    // BOTÕES DO JESSICARODRIGUES
    if (idClicado === 'botao-jessicarodrigues-1') {
        enviarParaBitrix(351, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/aeafd073b065e0e07ec90278aa6e0e03/showFile?&token=5fycxttfoopq', 703, 813, e);
    }
    if (idClicado === 'botao-jessicarodrigues-2') {
        enviarParaBitrix(351, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/9cd579653e1e5fc897361c35d3c4b394/showFile?&token=jzrjoyxed6xo', 703, 813, e);
    }
    if (idClicado === 'botao-jessicarodrigues-3') {
        enviarParaBitrix(351, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/3638d7311f6d9c14dcdf73158457016a/showFile?&token=kkpk9fkvggrp', 703, 813, e);
    }

    // BOTÕES DO ANALAURASOARES
    if (idClicado === 'botao-analaurasoares-1') {
        enviarParaBitrix(35596, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/726b73c064443d0b5106907dc594614d/showFile?&token=uas7qrjcr387', 703, 813, e);
    }
    if (idClicado === 'botao-analaurasoares-2') {
        enviarParaBitrix(35596, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/815b86193409f12c3b3d6498ee017a28/showFile?&token=94ez0sw1tq1p', 703, 813, e);
    }
    if (idClicado === 'botao-analaurasoares-3') {
        enviarParaBitrix(35596, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/c07e99088daa13de59c1ab4c48b7e47b/showFile?&token=f0c29ccfkz8b', 703, 813, e);
    }

    // BOTÕES DO EDIANESOARES
    if (idClicado === 'botao-edianesoares-1') {
        enviarParaBitrix(105, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/46fea24b0e53758aa58f89b27ac93b4e/showFile?&token=0nplbo9h9pd4', 703, 813, e);
    }
    if (idClicado === 'botao-edianesoares-2') {
        enviarParaBitrix(105, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/eeeb5e561f607f646be88a8c9afd0bd9/showFile?&token=5nswt40onm9k', 703, 813, e);
    }
    if (idClicado === 'botao-edianesoares-3') {
        enviarParaBitrix(105, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/e290f9e69da121e2f2d252703e421cbc/showFile?&token=ecc1sv2i9bwc', 703, 813, e);
    }

    // BOTÕES DO NADYAOLIVEIRA
    if (idClicado === 'botao-nadyaoliveira-1') {
        enviarParaBitrix(57, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/2d98c3799ac01f679873cc7ee0c44cbe/showFile?&token=jgvqb86i0ld3', 703, 813, e);
    }
    if (idClicado === 'botao-nadyaoliveira-2') {
        enviarParaBitrix(57, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/ddd06d579adf0bf0303263c46ee11151/showFile?&token=au23bcu3rapn', 703, 813, e);
    }
    if (idClicado === 'botao-nadyaoliveira-3') {
        enviarParaBitrix(57, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/5fe5fba82ce938d26dce395413fe8813/showFile?&token=11yay1dorz3z', 703, 813, e);
    }

    // BOTÕES DO ALESCAGLIONE
    if (idClicado === 'botao-alescaglione-1') {
        enviarParaBitrix(99, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/b41aa33c826513853a223d044a7813d2/showFile?&token=p0ahb4jb4tuu', 703, 813, e);
    }
    if (idClicado === 'botao-alescaglione-2') {
        enviarParaBitrix(99, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/e7c7a5d97f983c280b8e43a48928b822/showFile?&token=yyj2v1fufguj', 703, 813, e);
    }
    if (idClicado === 'botao-alescaglione-3') {
        enviarParaBitrix(99, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/aff08d18b9b3fd4189ce2dfaf1b8ff1b/showFile?&token=2s5edo4g46ly', 703, 813, e);
    }

    // BOTÕES DO BRENDAARAUJO
    if (idClicado === 'botao-brendhaaraujo-1') {
        enviarParaBitrix(46248, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/d6fa91e3ad92b4c8eb5658b4d74c84ff/showFile?&token=61laiwgwwgdn', 703, 813, e);
    }
    if (idClicado === 'botao-brendhaaraujo-2') {
        enviarParaBitrix(46248, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/53dd4f47f774ceabd7bf710fe7f8805c/showFile?&token=obpkuplqbqeb', 703, 813, e);
    }
    if (idClicado === 'botao-brendhaaraujo-3') {
        enviarParaBitrix(46248, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/3d54808433f5381b447c4a9fbe2d04dd/showFile?&token=hv95iy5a9puw', 703, 813, e);
    }
	
	
	// BOTÕES DO VICTORIACAMARGO
    if (idClicado === 'botao-victoriacamargo-1') {
        enviarParaBitrix(105480, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/a969f54e49a881b31c6fff9b62b17575/showFile?token=t9cpcwm531iy', 703, 813, e);
    }
    if (idClicado === 'botao-victoriacamargo-2') {
        enviarParaBitrix(105480, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/2e7e58c2b9382c71f1cf96b19de2e6a4/showFile?token=7wt1t97os7v9', 703, 813, e);
    }
    if (idClicado === 'botao-victoriacamargo-3') {
        enviarParaBitrix(105480, 'https://bitrix24public.com/cotefacil.bitrix24.com.br/docs/pub/df91d1de5f575c324705b37df1cbeb09/showFile?token=txnn1i248j18', 703, 813, e);
    }
	
	
	
	
	
	
	
	
	
});
</script>