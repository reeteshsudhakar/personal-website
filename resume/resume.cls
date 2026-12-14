\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{resume}[2026/12/13 Single-column resume]
\LoadClass[letterpaper,10pt]{article}
\RequirePackage[hmargin=0.5in,vmargin=0.45in]{geometry}
\RequirePackage{fix-cm}
% TinyTeX ships scalable Latin Modern glyphs for TS1 symbols such as bullets.
\DeclareFontFamilySubstitution{TS1}{cmr}{lmr}
\RequirePackage{microtype}
\RequirePackage{enumitem}
\RequirePackage[hidelinks]{hyperref}
\input{glyphtounicode}
\pdfgentounicode=1
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\setlength{\emergencystretch}{1em}
% Typography and spacing
\AtBeginDocument{\raggedright\fontsize{9}{10.8}\selectfont}
\setlist[itemize]{leftmargin=1.35em,labelsep=0.55em,topsep=0pt,partopsep=0pt,
    itemsep=0.7pt,parsep=0pt,label=\textbullet}

\newcommand{\name}[1]{%
    \hypersetup{pdftitle={#1 - Resume},pdfauthor={#1}}%
    {\centering\fontsize{25}{26}\selectfont\bfseries #1\par}}
\newcommand{\contact}[1]{\vspace{3pt}{\centering\fontsize{9.5}{11}\selectfont #1\par}}
\newcommand{\separator}{\hspace{0.45em}\textbar\hspace{0.45em}}

\newcommand{\heading}[1]{%
    \par\vspace{7pt}%
    {\bfseries\fontsize{11}{12}\selectfont%
    \textls[95]{\MakeUppercase{#1}}\par\vspace{2pt}\hrule height 0.5pt}}
\newcommand{\entry}[2]{%
    \par\vspace{4pt}{\fontsize{11}{12}\selectfont\bfseries #1\hfill
    {\normalfont\fontsize{9.5}{11}\selectfont #2}\par}}
\newcommand{\role}[2]{\par\addvspace{1.5pt}\textit{#1}\hfill #2\par\vspace{1pt}}
\newcommand{\skill}[2]{\par\vspace{2pt}{\bfseries #1:} #2\par}
