// Fixed wide view. The original hand, glazing, and plant recipes carry across the cut.
const HAND = `M 1294 534
  C 1224 504 1168 459 1126 422
  C 1107 406 1104 385 1101 367
  C 1098 347 1088 332 1078 331
  C 1068 331 1066 340 1071 353
  C 1077 372 1073 380 1061 377
  C 1039 370 1019 359 999 344
  L 937 302 C 926 294 913 290 910 298
  C 907 305 915 313 926 320 L 980 364
  L 913 330 C 897 322 879 315 875 324
  C 872 331 880 340 893 347 L 969 391
  L 898 365 C 885 360 869 356 866 364
  C 863 373 877 380 891 386 L 965 420
  L 914 407 C 900 403 889 402 887 410
  C 885 419 899 426 915 431 L 985 456
  C 1017 469 1042 464 1071 479
  C 1126 507 1204 577 1253 626 L 1294 594 Z`;

const LIT_LEAF = 'M 756 433 C 776 386 826 360 869 374 C 852 410 801 443 756 433 Z';

export function roomMarkup(id, landingX, landingY) {
  const ref = (name) => `url(#${id}-${name})`;
  return `
    <defs>
      <linearGradient id='${id}-plaster' x1='0%' y1='95%' x2='100%' y2='0%'>
        <stop stop-color='#dfc9ad'/><stop offset='.46' stop-color='#f4e7d0'/><stop offset='1' stop-color='#fff4d9'/>
      </linearGradient>
      <linearGradient id='${id}-glass' x2='10%' y2='100%'>
        <stop stop-color='#f7f2d7'/><stop offset='1' stop-color='#c4cdb0'/>
      </linearGradient>
      <linearGradient id='${id}-skin' gradientUnits='userSpaceOnUse' x1='1029' y1='327' x2='1000' y2='509'>
        <stop stop-color='#d4a082'/><stop offset='.52' stop-color='#c38b72'/><stop offset='1' stop-color='#aa6e5f'/>
      </linearGradient>
      <radialGradient id='${id}-patch' cx='.47' cy='.43' r='.56'>
        <stop stop-color='#ffe1a1'/><stop offset='.53' stop-color='#ffcb78'/><stop offset='.84' stop-color='#f6b572' stop-opacity='.87'/><stop offset='1' stop-color='#edaa6c' stop-opacity='.24'/>
      </radialGradient>
      <linearGradient id='${id}-leaf' x1='0%' y1='100%' x2='78%' y2='0%'>
        <stop stop-color='#456046'/><stop offset='1' stop-color='#7c935c'/>
      </linearGradient>
      <clipPath id='${id}-paneClip'><rect x='569' y='83' width='623' height='426'/></clipPath>
      <clipPath id='${id}-handClip'><path d='${HAND}'/></clipPath>
    </defs>
    <g data-piece='room'>
      <rect width='1280' height='720' fill='${ref('plaster')}'/>
      <path d='M 552 54 H 1189 L 569 682 H 86 Z' fill='#fff4d6' opacity='.24'/>
      <path d='M 556 510 H 1194 L 1110 613 H 454 Z' fill='#b39b80' opacity='.18'/>
      <path d='M 539 55 H 1221 V 543 H 539 Z' fill='#b69e83' opacity='.38'/>
      <path d='M 551 66 H 1214 V 527 H 551 Z' fill='#efe0bf'/>
      <path d='M 551 66 H 1214 L 1192 83 H 569 L 569 509 L 551 527 Z' fill='#fff2d3'/>
      <path d='M 1214 66 V 527 H 551 L 569 509 H 1192 V 83 Z' fill='#b59f83'/>
      <g clip-path='${ref('paneClip')}'>
        <rect x='569' y='83' width='623' height='426' fill='${ref('glass')}'/>
        <path d='M 543 330 Q 687 252 800 303 T 1009 291 Q 1105 225 1230 278 V 515 H 543 Z' fill='#b7c3a2' opacity='.72'/>
        <path d='M 548 410 Q 641 347 735 380 Q 838 410 931 350 Q 1055 288 1226 339 V 515 H 548 Z' fill='#879f83' opacity='.42'/>
        <path d='M 616 83 H 676 L 569 245 V 177 Z M 862 83 H 1103 L 762 509 H 638 Z' fill='#fff8df' opacity='.25'/>
      </g>
      <path d='M 839 83 H 855 V 509 H 839 Z M 569 216 H 1192 V 230 H 569 Z' fill='#dbc5a4'/>
      <path d='M 839 83 H 844 V 509 H 839 Z M 569 216 H 1192 V 221 H 569 Z' fill='#f8e9c8'/>
      <path d='M 538 519 H 1224 L 1254 546 H 510 Z' fill='#f8e8c7'/>
      <path d='M 510 546 H 1254 V 563 H 510 Z' fill='#c3a88c'/>
      <path d='M 510 546 H 1254' fill='none' stroke='#fff0d0' stroke-width='2'/>

      <ellipse cx='738' cy='544' rx='77' ry='7' fill='#957a5d' opacity='.17'/>
      <g fill='none' stroke='#607151' stroke-linecap='round'>
        <path d='M 724 509 Q 722 466 758 432 M 725 497 Q 711 450 679 420 M 720 504 Q 696 479 660 475' stroke-width='3.5'/>
        <path d='M 736 508 Q 759 480 795 471' stroke-width='2.5'/>
      </g>
      <path d='M 695 447 C 651 447 630 413 620 380 C 657 384 693 407 695 447 Z' fill='#607950'/>
      <path d='M 686 479 C 647 490 619 474 600 452 C 631 440 667 450 686 479 Z' fill='#76895d'/>
      <path d='M 777 477 C 798 448 827 442 856 451 C 842 474 807 487 777 477 Z' fill='#71865b'/>
      <path data-lit-leaf='' d='${LIT_LEAF}' fill='${ref('leaf')}'/>
      <g fill='none' stroke='#bac097' stroke-width='1.5' opacity='.61'>
        <path data-lit-leaf='' d='M 758 432 Q 802 409 856 380'/>
        <path d='M 694 446 Q 670 413 632 389 M 682 477 Q 651 464 615 456 M 781 475 Q 817 460 843 454'/>
      </g>
      <path data-lit-leaf='' data-piece='leafRim' d='M 756 433 C 776 386 826 360 869 374' fill='none' stroke='#ffe399' stroke-width='3.3' stroke-linecap='round'/>
      <path data-lit-leaf='' data-piece='leafVeinLight' d='M 798 411 Q 828 392 860 379' fill='none' stroke='#ffe399' stroke-width='1.55' stroke-linecap='round'/>
      <path d='M 692 501 H 757 L 748 536 Q 725 543 700 536 Z' fill='#b58366'/>
      <path d='M 695 510 H 754 L 750 529 Q 721 534 699 528 Z' fill='#c49779'/>
      <ellipse cx='724.5' cy='501' rx='32.5' ry='6' fill='#d7ad8d'/>
      <ellipse cx='724.5' cy='501' rx='26' ry='3.2' fill='#786449'/>

      <path d='${HAND}' fill='${ref('skin')}' stroke='#ad765f' stroke-width='1.5' stroke-linejoin='round'/>
      <g clip-path='${ref('handClip')}'>
        <path d='M 884 421 Q 964 420 1032 442 C 1099 464 1138 505 1177 532 L 1146 576 H 997 Z' fill='#8e594f' opacity='.18'/>
        <path d='M 911 301 Q 928 299 963 329 M 883 324 Q 908 327 928 341 M 876 365 Q 893 364 914 376' fill='none' stroke='#f5bf96' stroke-width='2' stroke-linecap='round' opacity='.59'/>
        <g transform='translate(${landingX} ${landingY})'>
          <g data-piece='palmLight'>
            <path d='M -57 -14 C -39 -27 -9 -29 17 -24 C 39 -19 65 -4 64 13 C 59 27 35 39 9 35 C -23 33 -53 17 -62 1 C -66 -5 -63 -11 -57 -14 Z' fill='${ref('patch')}'/>
            <path d='M -50 -14 C -29 -26 -6 -26 16 -23 C 33 -20 45 -14 54 -7' fill='none' stroke='#ffe0a0' stroke-width='1.5' stroke-linecap='round' opacity='.66'/>
          </g>
        </g>
        <g fill='none' stroke='#975f51' stroke-linecap='round'>
          <path d='M 981 390 Q 1002 401 1019 424 M 982 413 Q 998 418 1009 430' opacity='.46' stroke-width='1.65'/>
          <path d='M 1062 388 Q 1041 395 1037 413 Q 1035 426 1045 439' opacity='.45' stroke-width='1.8'/>
        </g>
      </g>
      <path d='M 1178 461 Q 1225 488 1280 513 L 1308 535 V 720 H 1253 Q 1199 648 1126 567 Q 1142 510 1178 461 Z' fill='#6c6c57'/>
      <path d='M 1160 480 Q 1211 512 1267 565 M 1133 550 Q 1197 604 1244 671' fill='none' stroke='#a19a78' stroke-width='2' opacity='.67'/>
      <path d='M 1178 461 Q 1163 507 1126 567' fill='none' stroke='#d1be98' stroke-width='3' opacity='.66'/>
    </g>`;
}
