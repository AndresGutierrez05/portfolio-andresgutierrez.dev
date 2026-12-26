import { CreateStack, type CopyTranslations, type ExperienceReview, type ExternalLinks, type LastestTechStack, type Stack } from "../utilities/types";
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdMailOutline } from "react-icons/md";

export const stackList: Stack[]  = [
  {...CreateStack, id: 1, value: '.NET CORE', experienceDuration: 4 },
  {...CreateStack, id: 3, value: 'SQL SERVER', experienceDuration: 6 },
  {...CreateStack, id: 2, value: 'C#', experienceDuration: 7 },
  {...CreateStack, id: 4, value: 'AZURE', experienceDuration: 2 },
  {...CreateStack, id: 5, value: 'AZURE DEVOPS', experienceDuration: 4 },
  {...CreateStack, id: 6, value: 'SCRUM', experienceDuration: 4 },
  {...CreateStack, id: 7, value: 'WCF', experienceDuration: 4 },
  {...CreateStack, id: 8, value: 'API RESTFUL', experienceDuration: 5 },
  {...CreateStack, id: 9, value: 'HTML5', experienceDuration: 8 },
  {...CreateStack, id: 10, value: 'CSS3', experienceDuration: 8 },
  {...CreateStack, id: 11, value: 'REACT', experienceDuration: 4 },
  {...CreateStack, id: 12, value: 'NEXT.JS', experienceDuration: 2 },
  {...CreateStack, id: 13, value: 'TYPESCRIPT', experienceDuration: 3 },
  {...CreateStack, id: 14, value: 'FIGMA', experienceDuration: 1 },
  {...CreateStack, id: 15, value: 'REDUX', experienceDuration: 3 },
  {...CreateStack, id: 16, value: 'REACT NATIVE', experienceDuration: 2 },
  {...CreateStack, id: 17, value: '.NET', experienceDuration: 6 },
  {...CreateStack, id: 18, value: 'ASP.NET CORE', experienceDuration: 3 },
  {...CreateStack, id: 19, value: 'MONGO DB', experienceDuration: 2 },
  {...CreateStack, id: 20, value: 'RABBITMQ', experienceDuration: 1 },
  {...CreateStack, id: 21, value: 'JIRA', experienceDuration: 1 },
  {...CreateStack, id: 22, value: 'NODE.JS', experienceDuration: 2 },
  {...CreateStack, id: 23, value: 'JQUERY', experienceDuration: 3 },
  {...CreateStack, id: 24, value: 'ORACLE PL SQL', experienceDuration: 1 },
  {...CreateStack, id: 25, value: 'WINDOWS SERVER', experienceDuration: 4 },
  {...CreateStack, id: 26, value: 'ASP.NET', experienceDuration: 2 },
  {...CreateStack, id: 27, value: 'VB .NET', experienceDuration: 2 },
  {...CreateStack, id: 28, value: 'ASPX', experienceDuration: 2 },
  {...CreateStack, id: 29, value: 'ASMX', experienceDuration: 4 },
  {...CreateStack, id: 30, value: 'POSTGRESQL', experienceDuration: 1 },
  {...CreateStack, id: 31, value: 'HELPDESK', experienceDuration: 1 },
  {...CreateStack, id: 32, value: 'SAAS', experienceDuration: 4 },
  {...CreateStack, id: 33, value: 'OFFICE TOOLS', experienceDuration: 8 },
  {...CreateStack, id: 34, value: 'CI/CD', experienceDuration: 2 },
  {...CreateStack, id: 35, value: 'Generative AI', experienceDuration: 1 },
  {...CreateStack, id: 36, value: 'AI prompting', experienceDuration: 2 },
  {...CreateStack, id: 37, value: 'JAVA', experienceDuration: 6, timeType: 1 },
  {...CreateStack, id: 38, value: 'PYTHON', experienceDuration: 6, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 39, value: 'KOTLIN', experienceDuration: 6, timeType: 1 },
  {...CreateStack, id: 40, value: 'TCP/UDP', experienceDuration: 2 },
  {...CreateStack, id: 41, value: 'SOAP', experienceDuration: 3 },
  {...CreateStack, id: 42, value: 'XML', experienceDuration: 3 },
  {...CreateStack, id: 43, value: 'JSON', experienceDuration: 8 },
  {...CreateStack, id: 44, value: 'CLOUD WEB JOBS', experienceDuration: 2 },
  {...CreateStack, id: 45, value: 'IIS - INTERNET INFORMATION SERVICES', experienceDuration: 4 },
  {...CreateStack, id: 46, value: 'BOOTSTRAP', experienceDuration: 1 },
  {...CreateStack, id: 47, value: 'MATERIALDESIGN', experienceDuration: 1 },
  {...CreateStack, id: 48, value: 'ANTDESIGN', experienceDuration: 2 },
  {...CreateStack, id: 49, value: 'BLAZOR', experienceDuration: 2 },
  {...CreateStack, id: 50, value: 'MVC', experienceDuration: 5 },
  {...CreateStack, id: 51, value: 'CODE FIRST', experienceDuration: 3 },
  {...CreateStack, id: 52, value: 'ADO.NET ENTITY FRAMEWORK', experienceDuration: 5 },
  {...CreateStack, id: 54, value: 'GIT', experienceDuration: 5 },
  {...CreateStack, id: 55, value: 'TFS - Team Foundation Server', experienceDuration: 3 },
  {...CreateStack, id: 56, value: 'AZURE PIPELINES', experienceDuration: 3 },
  {...CreateStack, id: 57, value: 'CLOUDFLARE', experienceDuration: 2, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 58, value: 'AWS', experienceDuration: 2, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 59, value: 'KUBERNETES', experienceDuration: 1, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 60, value: 'DOCKER', experienceDuration: 1, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 61, value: 'UNITY', experienceDuration: 5, timeType: 1, isJobExperience: false },
  {...CreateStack, id: 62, value: 'OOP (OBJECT-ORIENTED PROGRAMMING)', experienceDuration: 7 },
  {...CreateStack, id: 63, value: 'FUNCTIONAL PROGRAMMING', experienceDuration: 3 },
  {...CreateStack, id: 64, value: 'MYSQL', experienceDuration: 2 },
  {...CreateStack, id: 65, value: 'UI/UX Design', experienceDuration: 5 },
  {...CreateStack, id: 66, value: 'LLM Integration', isJobExperience: false },
  {...CreateStack, id: 67, value: 'GRAPHQL', isJobExperience: false },
  {...CreateStack, id: 68, value: 'GITHUB ACTIONS', isJobExperience: false },
]

export const lastestTechStack = [
  { id: "01", title: ".NET", description: "Full-Stack development" },
  { id: "02", title: "Azure", description: "Cloud & Devops" },
  { id: "03", title: "CI/CD", description: "Build & release automation" },
  { id: "04", title: "React", description: "Frontend development" },
  { id: "05", title: "SQL Server", description: "Relational databases" },
] as LastestTechStack[];

export const experiencesList = [
  {
    key: 'globant',
    company: 'GLOBANT',
    stack: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 25, 32, 35, 36, 40, 41, 42, 43, 44, 45, 49, 52, 55, 62],
    link: 'https://www.globant.com/',
  },
  {
    key: 'figroup',
    company: 'IF GROUP',
    stack: [11, 12, 13, 3, 2, 1, 4, 14, 5, 15, 6, 8, 9, 10, 32, 34, 35, 36, 41, 43, 44, 49, 51, 52, 54, 56, 62, 63, 65],
    link: 'https://www.fi-group.global/',
  },
  {
    key: 'accenture',
    company: 'ACCENTURE',
    stack: [11, 16, 12, 13, 1, 17, 2, 18, 4, 3, 19, 14, 5, 20, 15, 21, 22, 6, 23, 7, 8, 24, 9, 10, 32, 34, 41, 42, 43, 44, 45, 49, 50, 51, 52, 54, 55, 56, 62, 63, 65],
    link: 'https://www.accenture.com/en',
  },
  {
    key: 'componenteserviex',
    company: 'COMPONENTE SERVIEX',
    stack: [17, 2, 25, 3, 25, 26, 7, 8, 9, 10, 41, 43, 45, 50, 51, 52, 55, 62, 64],
    link: 'https://www.linkedin.com/company/componente-serviex/',
  },
  {
    key: 'azsmart',
    company: 'AZSMART TECHNOLOGY',
    stack: [11, 16, 12, 13, 17, 2, 27, 28, 29, 4, 3, 30, 5, 15, 31, 22, 23, 7, 8, 9, 10, 37, 39, 40, 41, 42, 43, 45, 50, 51, 52, 54, 55, 62, 63, 65],
    link: 'https://www.azsmart.net/',
  },
] as Array<ExperienceReview>;

const urlGithub = 'https://github.com/AndresGutierrez05'
const urlLinkedin = 'https://www.linkedin.com/in/andresgutierrezdev/'
const email = 'mailto:leal1577@hotmail.com'

export const externalLinks = [
  {
    title: 'GitHub',
    url: urlGithub,
    description: new URL(urlGithub).hostname + new URL(urlGithub).pathname,
    icon: FaGithub
  },
  {
    title: 'LinkedIn',
    url: urlLinkedin,
    description: new URL(urlLinkedin).hostname + '/AndresCamiloGutierrezLeal',
    icon: FaLinkedin
    },
  {
    title: 'Mail',
    url: email,
    description: '',
    icon: MdMailOutline
  },
] as Array<ExternalLinks>;

const EducationDefaultValue = {
    ended: true  
}

export const copy: CopyTranslations = {
  en: {
    helloLabel: "HELLO, I'M",
    roleLabel: 'Software Engineer',
    introLabel:
      `I build reliable software solutions with thoughtful interfaces and maintainable code, turning complex challenges into simple, effective experiences.
Software Engineer with approximately 8 years of experience in software development, primarily as a Full-Stack Developer, working across diverse industries and mainly within Agile/Scrum environments. Experienced in collaborating with cross-functional teams and actively contributing to all Scrum ceremonies, including Sprint Planning, Daily Scrums, Sprint Reviews, and Sprint Retrospectives.
Throughout my career, I have combined technical expertise, problem-solving skills, and a proactive mindset to deliver high-quality software solutions. I value collaboration, continuous learning, and professional growth, constantly exploring new technologies, tools, IA and programming languages to expand my skill set.`,
    language: 'LANGUAGE',
    introTitleLabel: 'Introduction',
    experienceLabel: 'Work experience',
    experienceDetailLabel : 'Work experience detail',
    educationLabel: 'Degrees and courses',
    degreesLabel : 'Degrees',
    coursesLabel : 'Courses',
    LanguagesLabel : 'Languages',
    scrollIntroLabel: 'Go to introduction',
    scrollExperiencesLabel: 'Go to Experiences',
    scrollEducationLabel: 'Go to Education',
    scrollLanguagesLabel: 'Go to Languages',
    scrollStackHistoryLabel: 'Go to Tech Stack',
    careerLabel: 'CAREER TIMELINE',
    viewMoreDetailLabel: 'View More',
    educationTitleLabel: 'EDUCATION TIMELINE',
    recentLabel: 'MOST RECENT ROLE',
    previousLabel: 'PREVIOUS ROLE',
    responsibilitiesLabel: 'RESPONSABILITIES',
    highlightsLabel: 'HIGHLIGHTS',
    descriptionLabel: 'DESCRIPTION',
    stacksLabel: 'USED STACKS',
    externalLinksTitleLabel: 'Find me online',
    externalLinksDescriptionLabel: 'Connect with me through my online profiles.',
    languageTitleLabel: 'Languages',
    latestStacksLabel: 'latest Tech stack',
    advancedStacksLabel: 'Advanced Experience',
    middleStacksLabel: 'Middle Experience',
    basicStacksLabel: 'Basic Experience',
    stackHistoryLabel: 'Tech History Stacks',
    currentlyStacksLabel: 'Currently Exploring',
    monthsLabel: 'Months',
    yearsLabel: 'Years',
    experiences: {
        globant : {
            highlights: [
                'Worked on high-availability debit, credit, and payment systems, enhancing the software used directly by bank tellers and customer service representatives to process these transactions.',
                'Contributed to modernization and migration initiatives.',
                'Built and maintained backend services using .NET and SQL Server.',
            ],
            role: 'Senior .NET Developer',
            location: 'Colombia · Bogotá · Remote',
            periodTime: 'JAN 2025 – SEP 2025',
            period:'APPROX. 10 MONTHS',
            information: `Worked on the development of high-availability financial software handling payments, debits, credits,
                        and other financial transactions as part of a globally distributed, multicultural team, using English as
                        the primary language of communication. Designed and delivered high-quality software solutions using
                        .NET and SQL Server across Azure cloud and on-premises environments. Responsible for
                        implementing new features and contributing to the development of a more scalable version of the
                        platform as part of an ongoing migration and modernization initiative, transitioning legacy components
                        to .NET Core-based APIs and applying software design patterns to improve maintainability, scalability,
                        and code quality.`,
        },
        figroup : {
            highlights: [
                'Managed new features for a global fiscal grants product website, supporting five languages and country-specific configurations tailored to the requirements and regulations of each market.',
                'I implemented code first to avoid in 100% the unnecessary mapped classes of Databases tables.',
                'Built and maintained frontend and backend services using .NET, React and SQL Server.',
            ],
            role: 'Senior .NET React Developer',
            location: 'Colombia · Bogotá · Remote',
            periodTime: 'OCT 2023 - SEP 2024',
            period: 'APPROX. 1.2 YEARS',
            information: `Worked as part of a globally distributed, multicultural development team on a fiscal grants
                            management platform used across multiple countries, contributing to the design, development, and
                            delivery of new features. Developed high-quality software solutions using .NET Core, Node.js, React,
                            TypeScript, and SQL Server, following software engineering best practices and Agile methodologies. <br>
                            Since the platform served users in different countries, I also contributed to supporting multilingual
                            functionality and country-specific features and options based on regional requirements. 
                            Leveraged Azure cloud services and Azure DevOps tools for source code management, CI/CD
                            pipelines, WebJobs, and storage solutions. Also used the Code First approach with Entity Framework
                            to manage database schemas and generate migrations directly from C# code, reducing the need for
                            manually maintained entity mappings and improving database change management. Applied software
                            design patterns to promote maintainability, scalability, and code quality.`,
        },
        accenture : {
            highlights: [
                'Mainly in front-end development and refactoring as needed the mockup designs of UX team provided by the client in Figma.',
                'Parallelly I had an Accenture`s role as a people lead, which provides a professional process support to junior colleagues in the company improve their career path in 20%.',
                'Developed frontend applications with React, Next.js and TypeScript.',
                'Modernization of E-Commerce web site and mobile application.',
            ],
            role: 'Application Developer Senior Analyst',
            location: 'Colombia · Bogotá · Remote',
            periodTime: 'FEB 2021 - OCT 2023',
            period: 'APPROX. 2.8 YEARS',
            information: `At Accenture, I had the opportunity to contribute to three different client projects, all delivered under a
                            Software as a Service (SaaS) model and following the Scrum methodology. <br>
                            <b>First Project</b> Telecommunications E-commerce Platform
                            Collaborated with a development team to deliver new features, enhancements, and bug fixes for a
                            telecommunications e-commerce platform. Participated in project planning, software development,
                            and the initial stages of production operations, helping ensure a smooth transition from development
                            to deployment. The project involved .NET technologies (MVC, WCF, Web API, and .NET Core), PL/SQL,
                            MongoDB, and Microsoft Azure cloud services for application deployment, WebJobs and DB. <br>
                            <b>Second Project</b> Energy Consumption and Financial Algorithms
                            Contributed to a short-term project focused on maintaining and enhancing the financial algorithms of
                            an energy consumption service built using .NET Framework 4.5+ (MVC, WCF, and Web API), with Jira
                            for project tracking. Participated in project planning, development, and the initial stages of production
                            operations. In parallel, I served as a People Lead at Accenture, providing professional guidance and
                            career development support to junior colleagues, mentoring developers, and sharing technical
                            knowledge as a technical coach. <br>
                            <b>Third Project</b> Telecommunications E-commerce Modernization and Mobile Development
                            Worked on the refactoring and modernization of the telecommunications e-commerce platform
                            introduced in the first project, focusing primarily on front-end development using Next.js, React.js,
                            Redux, and TypeScript. Implemented UX/UI designs provided by the client through Figma, improving
                            the platform's maintainability and user experience while supporting the evolution of its existing
                            features.<br>
                            In parallel, contributed to the development of a mobile version of the e-commerce platform using React
                            Native, helping extend the service to mobile users. Collaborated closely with cross-functional teams
                            throughout the development process, following the SaaS delivery model and Scrum methodology. I
                            also continued serving as a People Lead, supporting colleagues' professional development and
                            growth.`,
        },
        componenteserviex : {
            highlights: [
                'To ensure the high security level required, therefore I had implementing security practices like Encryption,  obfuscate, multiple authentication factor and another practices in OWASP securing in 100% the security of all transactions in the platform',
                'Implemented the company`s first RESTful APIs, leading the modernization of existing WCF services and establishing a new communication strategy between the backend and various banking applications. Additionally, provided technical guidance and support to fellow developers to facilitate the adoption of the new architecture and standardize RESTful service integration across the company`s projects.'
            ],
            role: 'Software Engineer T2 (Middle)',
            location: 'Colombia · Bogotá',
            periodTime: 'JUL 2019 - NOV 2020',
            period: 'APPROX. 1.3 YEARS',
            information: `Developed and maintained the banking website of the company's key client, working with a .NET
                            technology stack including C#, VB.NET, ASP.NET, MVC, WCF, and Web API, as well as JavaScript and
                            SQL Server. Conducted in-depth architectural analyses to identify opportunities for product
                            improvement and evaluate the technical feasibility of new projects.<br>
                            Given the sensitive nature of banking systems, I implemented security best practices to strengthen the
                            protection of financial transactions and sensitive data. These included encryption, code obfuscation,
                            multi-factor authentication (MFA), and security measures aligned with OWASP guidelines, helping
                            mitigate security risks and improve the platform's overall security posture.`,
        },
        azsmart : {
            highlights: [
                'Collaborated with another developer to design and implement a new web-based tool called VRP (Vehicle Routing Problem), powered by a route optimization algorithm. The solution generated optimized routes for different resources through a structured workflow involving resource configuration and destination assignment. Additionally, implemented interactive geographical visualization using Google Maps, including markers, route paths, and geofences to provide a clear representation of the generated routes.',
                'Introduce to the company new technologies like React to refactor mostly used tools in the platform and make new features as well.',
                'As a provider Geolocation-Services Company I learned tools as google maps API or OpenStreetMap API also support products based on the above mentioned tools.',
                'One notable achievement was modernizing an AVL reporting feature by replacing a basic data table with an interactive map. This improvement enhanced the user experience and reduced user requests by approximately 70%'
            ],
            role: 'Trainee developer -> Semi-Senior Developer',
            location: 'Colombia · Bogotá',
            periodTime: 'SEP 2016 - JUN 2019',
            period: 'APPROX. 2.9 YEARS',
            information: `As an early stage of my software development career, I joined a company with a lean development team, where I progressed through three different positions, from Trainee and Junior Developer to Semi-Senior Developer. This progression allowed me to gradually expand my technical skills, take on greater responsibilities, and gain experience across the entire software development lifecycle, including software development, database administration, infrastructure maintenance, troubleshooting, and ongoing product support.<br>
              I initially focused on front-end development using JavaScript, HTML, and jQuery, while supporting back-end development with VB.NET and the .NET ecosystem, mainly through bug fixing and maintenance tasks. As my experience grew, I expanded into full-stack development, working with technologies such as React, Node.js, JavaScript, jQuery, C#, VB.NET, ASP.NET, MVC, ASMX, and REST APIs, alongside SQL Server and PostgreSQL databases.<br>
              I also contributed to the modernization of the company's platform by introducing React into existing tools, refactoring frequently used features, improving usability, and enabling the implementation of new functionalities. Later, as the leader of the new projects team, I combined my development and maintenance responsibilities with participation in client meetings, helping identify business needs, clarify requirements, and evaluate their technical implications.<br>
              Working for a geolocation services provider also gave me valuable experience integrating Google Maps API and OpenStreetMap API into location-based products. In addition to application development, I was responsible for maintaining two critical databases using SQL Server and PostgreSQL, handling both development and infrastructure-related tasks, including database backups and restores, cursor management, index optimization, and general database maintenance.`,
        },
    },
    educationHistory:{
      degrees : [
        {
          ...EducationDefaultValue,
          title : 'Software Engineer - Bachelor Degree',
          school : 'Fundacion Universitaria Uninpahu',
          description : 'Through this program, I gained the skills to design, develop, and maintain information systems by leveraging hardware and software tools to address the strategic needs of public, private, and mixed-sector organizations. I also acquired the knowledge and expertise to propose innovative technological solutions in areas such as Cloud Computing, Big Data, Artificial Intelligence, Cybersecurity, and Data Analytics.',
          location : 'Colombia - Bogota',
          periodTime : '2017 - 2019',
          
        },
        {
          ...EducationDefaultValue,
          title : 'Information Systems Analysis and Development - Technologist Degree',
          school : 'SENA',
          description : 'Gained the ability to analyze organizational processes, identify needs and problems, and develop technological solutions such as software applications, databases, and workflows to address them effectively.',
          location : 'Colombia - Bogota',
          periodTime : '2015 - 2016',
          
        },
      ],
      courses : [
        {
          title: 'Japanese Language Studies',
          school: 'ICA International Conversation Academy',
          description: 'Developing my Japanese language proficiency through structured coursework, practical communication, and interaction in a multicultural learning environment.',
          location: 'Tokyo, Japan',
          periodTime: 'Present',
          ended: false
        },
        {
          ...EducationDefaultValue,
          title : 'Unity 5 Basic - Course',
          school : 'Udemy',
          description : 'Gained foundational knowledge of 2D game development using Unity, covering asset management, C# scripting, classes, sprites, prefabs, animations, and game logic. Developed an understanding of how these components work together to create interactive 2D experiences.',
          location : 'Remote',
          periodTime : '2020',
        },
        {
          ...EducationDefaultValue,
          title : 'Full-stack developer - Course',
          school : 'Institucion universitaria uninpahu (ColCiencias)',
          description : 'Gained hands-on experience in full-stack web application development using Ruby on Rails, learning to build and manage applications by integrating frontend and backend components, handling databases, and implementing core web functionalities.',
          location : 'Remote',
          periodTime : '2019',
        },
      ]
    },
    languages:[
      {
        language: 'English',
        level: 'Upper-Intermediate (B2)'
      },
      {
        language: 'Spanish',
        level: 'Native'
      },
      {
        language: 'Japanese',
        level: 'Upper-Intermediate (N2)'
      },
    ],
    introScrollLabel: 'Scroll to explore',
    footerLabel: 'All rights reserved.',
  },
  
es: {
  helloLabel: 'HOLA, SOY',
  roleLabel: 'Ingeniero de Software',
  introLabel:
    `Desarrollo soluciones de software confiables, con interfaces intuitivas y código mantenible, transformando desafíos complejos en experiencias sencillas y efectivas. Soy Ingeniero de Software con aproximadamente 8 años de experiencia en desarrollo de software, principalmente como desarrollador Full Stack, trabajando en diferentes sectores y, en su mayoría, dentro de entornos Agile/Scrum. Tengo experiencia colaborando con equipos multidisciplinarios y participando activamente en todas las ceremonias de Scrum, incluyendo la planificación de sprints, reuniones diarias (Daily Scrums), revisiones de sprint y retrospectivas. 
    A lo largo de mi carrera, he combinado conocimientos técnicos, habilidades para resolver problemas y una actitud proactiva para desarrollar soluciones de software de alta calidad. Valoro el trabajo en equipo, el aprendizaje continuo y el crecimiento profesional, explorando constantemente nuevas tecnologías, herramientas, inteligencia artificial y lenguajes de programación para ampliar mis habilidades.`,
  language: 'IDIOMA',
  introTitleLabel: 'Introducción',
  experienceLabel: 'Experiencia laboral',
  experienceDetailLabel : 'Experiencia detallada',
  educationLabel: 'Grados y cursos',
  LanguagesLabel : 'Idiomas',
  degreesLabel : 'Grados',
  coursesLabel : 'Cursos',
  scrollIntroLabel: 'Ir a la introducción',
  scrollExperiencesLabel: 'Ir a las Experiencias',
  scrollEducationLabel: 'Ir a la Educacion',
  scrollLanguagesLabel: 'Ir a Idiomas',
  scrollStackHistoryLabel: 'Ir a Tecnologias',
  careerLabel: 'TRAYECTORIA PROFESIONAL',
  viewMoreDetailLabel: 'Ver Mas',
  educationTitleLabel: 'HISTORIAL EDUCATIVO',
  recentLabel: 'EXPERIENCIA MÁS RECIENTE',
  previousLabel: 'EXPERIENCIA ANTERIOR',
  responsibilitiesLabel: 'RESPONSABILIDADES',
  highlightsLabel: 'LOGROS DESTACADOS',
  descriptionLabel: 'DESCRIPCIÓN',
  stacksLabel: 'TECNOLOGÍAS USADAS',
  externalLinksTitleLabel: 'Encuéntrame en línea',
  externalLinksDescriptionLabel: 'Conecta conmigo a través de mis perfiles.',
  languageTitleLabel: 'Idiomas',
  latestStacksLabel: 'Ultimo stack tecnológico',
  advancedStacksLabel: 'Nivel Avanzado',
  middleStacksLabel: 'Nivel Medio',
  basicStacksLabel: 'Nivel Basico',
  stackHistoryLabel: 'Stack tecnológico',
  currentlyStacksLabel: 'Actualmente Explorando',
  monthsLabel: 'Meses',
  yearsLabel: 'Años',
  experiences: {
    globant: {
      highlights: [
        'Administré el sistema de débito, crédito y pagos de alta disponibilidad, mejorando el software utilizado directamente por los cajeros y asesores bancarios para procesar este tipo de transacciones.',
        'Participé en iniciativas de modernización y migración de sistemas.',
        'Desarrollé y mantuve servicios backend utilizando .NET y SQL Server.',
      ],
      role: 'Desarrollador Senior .NET',
      location: 'Colombia · Bogotá · Remoto',
      periodTime: 'ENE 2025 – SEP 2025',
      period: 'APROX. 10 MESES',
      information: `Trabajé en el desarrollo de software financiero de alta disponibilidad encargado de gestionar pagos, débitos, créditos y otras transacciones financieras, como parte de un equipo multicultural y distribuido globalmente, utilizando el inglés como principal idioma de comunicación. <br>
        Diseñé y desarrollé soluciones de software de alta calidad utilizando .NET y SQL Server, tanto en entornos de Azure Cloud como en infraestructura local (on-premises). <br>
        Fui responsable de implementar nuevas funcionalidades y contribuir al desarrollo de una versión más escalable de la plataforma, como parte de una iniciativa de migración y modernización. Este proceso incluía la transición de componentes heredados hacia APIs basadas en .NET Core y la aplicación de patrones de diseño de software para mejorar la mantenibilidad, escalabilidad y calidad del código.`,
    },

    figroup: {
      highlights: [
        'Gestioné nuevas funcionalidades para un sitio web global de subvenciones fiscales, que ofrecía soporte para cinco idiomas y configuraciones específicas adaptadas a los requisitos y regulaciones de cada país.',
        'Implementé el enfoque Code First para eliminar la necesidad de mantener manualmente clases de mapeo de tablas de bases de datos.',
        'Desarrollé y mantuve servicios frontend y backend utilizando .NET, React y SQL Server.',
      ],
      role: 'Desarrollador Senior .NET y React',
      location: 'Colombia · Bogotá · Remoto',
      periodTime: 'OCT 2023 – SEP 2024',
      period: 'APROX. 1,2 AÑOS',
      information: `Trabajé como parte de un equipo de desarrollo multicultural y distribuido globalmente en una plataforma de gestión de incentivos fiscales utilizada en varios países, participando en el diseño, desarrollo y entrega de nuevas funcionalidades.
        Desarrollé soluciones de software utilizando .NET Core, Node.js, React, TypeScript y SQL Server, siguiendo buenas prácticas de ingeniería de software y metodologías ágiles.
        Debido a que la plataforma prestaba servicio a usuarios de diferentes países, también contribuí a implementar funcionalidades multilingües y opciones específicas para cada país, de acuerdo con sus requisitos regionales.
        Utilicé servicios de Azure Cloud y herramientas de Azure DevOps para la gestión del código fuente, pipelines de CI/CD, WebJobs y soluciones de almacenamiento. <br>
        También implementé el enfoque Code First mediante Entity Framework para gestionar los esquemas de bases de datos y generar migraciones directamente desde el código C#, reduciendo la necesidad de mantener manualmente los mapeos de entidades y mejorando la gestión de cambios en la base de datos.
        Apliqué patrones de diseño de software para favorecer la mantenibilidad, escalabilidad y calidad del código.`,
    },

    accenture: {
      highlights: [
        'Me enfoqué principalmente en el desarrollo frontend y en la adaptación de los diseños UX/UI proporcionados por el cliente mediante Figma.',
        'Desempeñé paralelamente el rol de People Lead, brindando orientación profesional y acompañamiento a desarrolladores junior para impulsar su crecimiento profesional.',
        'Desarrollé aplicaciones frontend utilizando React, Next.js y TypeScript.',
        'Participé en la modernización de una plataforma de comercio electrónico y su aplicación móvil.',
      ],
      role: 'Analista Senior de Desarrollo de Aplicaciones',
      location: 'Colombia · Bogotá · Remoto',
      periodTime: 'FEB 2021 – OCT 2023',
      period: 'APROX. 2,8 AÑOS',
      information: `En Accenture tuve la oportunidad de participar en tres proyectos diferentes para distintos clientes, todos desarrollados bajo un modelo de Software as a Service (SaaS) y siguiendo la metodología Scrum. <br><br>
        <b>Primer proyecto</b>: Plataforma de comercio electrónico para telecomunicaciones.
        Colaboré con un equipo de desarrollo en la implementación de nuevas funcionalidades, mejoras y correcciones de errores para una plataforma de comercio electrónico de telecomunicaciones. Participé en la planificación, desarrollo de software y primeras etapas de operación en producción, contribuyendo a una transición fluida entre el desarrollo y el despliegue.
        El proyecto utilizaba tecnologías .NET (MVC, WCF, Web API y .NET Core), PL/SQL, MongoDB y servicios de Microsoft Azure para el despliegue de aplicaciones, WebJobs y bases de datos. <br><br>
        <b>Segundo proyecto</b>: Consumo energético y algoritmos financieros. 
        Participé en un proyecto de corta duración enfocado en el mantenimiento y mejora de los algoritmos financieros de un servicio de consumo energético desarrollado con .NET Framework 4.5+ (MVC, WCF y Web API), utilizando Jira para el seguimiento del proyecto.
        Colaboré en la planificación, desarrollo y primeras etapas de operación en producción. Paralelamente, desempeñé el rol de People Lead en Accenture, brindando orientación profesional y apoyo al desarrollo de carrera de compañeros junior, realizando mentorías y compartiendo conocimientos técnicos como coach. <br><br>
        <b>Tercer proyecto</b>: Modernización de una plataforma de comercio electrónico de telecomunicaciones y desarrollo móvil. 
        Trabajé en la refactorización y modernización de la plataforma de comercio electrónico de telecomunicaciones del primer proyecto, centrándome principalmente en el desarrollo frontend con Next.js, React.js, Redux y TypeScript.
        Implementé los diseños UX/UI proporcionados por el cliente mediante Figma, mejorando la mantenibilidad y experiencia de usuario de la plataforma, además de contribuir a la evolución de sus funcionalidades existentes.
        Paralelamente, participé en el desarrollo de una versión móvil de la plataforma utilizando React Native, ampliando así el servicio para usuarios de dispositivos móviles.
        Colaboré estrechamente con equipos multidisciplinarios durante todo el proceso de desarrollo, siguiendo el modelo de entrega SaaS y la metodología Scrum. También continué desempeñando el rol de People Lead, apoyando el crecimiento y desarrollo profesional de mis compañeros.`,
    },

    componenteserviex: {
      highlights: [
        'Implementé prácticas de seguridad como cifrado, ofuscación de código y autenticación multifactor, junto con medidas alineadas con OWASP para proteger las transacciones de la plataforma.',
        'Implementé las primeras APIs RESTful de la compañía, liderando la modernización de los servicios WCF existentes y estableciendo una nueva estrategia de comunicación entre el backend y las distintas aplicaciones bancarias. También proporcioné orientación y soporte técnico a otros desarrolladores para facilitar la adopción de la nueva arquitectura y estandarizar la integración de servicios RESTful.',
      ],
      role: 'Ingeniero de Software T2 (Nivel intermedio)',
      location: 'Colombia · Bogotá',
      periodTime: 'JUL 2019 – NOV 2020',
      period: 'APROX. 1,3 AÑOS',
      information: `Desarrollé y mantuve el sitio web bancario de uno de los principales clientes de la compañía, trabajando con un conjunto de tecnologías .NET que incluía C#, VB.NET, ASP.NET, MVC, WCF y Web API, además de JavaScript y SQL Server.
        Realicé análisis arquitectónicos detallados para identificar oportunidades de mejora del producto y evaluar la viabilidad técnica de nuevos proyectos.
        Debido a la naturaleza sensible de los sistemas bancarios, implementé buenas prácticas de seguridad para reforzar la protección de las transacciones financieras y los datos sensibles.<br>
        Entre estas medidas se incluyeron el cifrado, la ofuscación de código, la autenticación multifactor (MFA) y otras prácticas de seguridad alineadas con las directrices de OWASP, contribuyendo a mitigar riesgos y mejorar la postura de seguridad general de la plataforma.`,
    },

    azsmart: {
      highlights: [
        'Colaboré con otro desarrollador en el diseño e implementación de una nueva herramienta web llamada VRP (Vehicle Routing Problem), basada en un algoritmo de optimización de rutas. La solución generaba rutas optimizadas para diferentes recursos mediante un flujo de trabajo que incluía la configuración de recursos y la asignación de destinos. También implementé visualizaciones geográficas interactivas con Google Maps, incluyendo marcadores, rutas y geocercas.',
        'Introduje tecnologías como React en la compañía para refactorizar herramientas utilizadas frecuentemente en la plataforma y desarrollar nuevas funcionalidades.',
        'Adquirí experiencia con APIs de geolocalización como Google Maps API y OpenStreetMap API, además de brindar soporte a productos basados en estas tecnologías.',
        'Uno de mis logros más destacados fue modernizar una funcionalidad de reportes AVL, reemplazando una tabla de datos básica por un mapa interactivo. Esta mejora optimizó la experiencia de usuario y redujo aproximadamente un 70 % las solicitudes de soporte de los usuarios.',
      ],
      role: 'Desarrollador semisenior',
      location: 'Colombia · Bogotá',
      periodTime: 'SEP 2016 – JUN 2019',
      period: 'APROX. 2,9 AÑOS',
      information: `En una etapa inicial de mi carrera como desarrollador de software, me incorporé a una empresa con un equipo de desarrollo reducido, donde evolucioné a través de tres posiciones diferentes, desde Trainee y Junior Developer hasta Semi-Senior Developer. Esta progresión me permitió ampliar gradualmente mis habilidades técnicas, asumir mayores responsabilidades y adquirir experiencia a lo largo de todo el ciclo de vida del desarrollo de software, incluyendo desarrollo de aplicaciones, administración de bases de datos, mantenimiento de infraestructura, resolución de problemas técnicos y soporte continuo de productos.<br>
        Inicialmente, me enfoqué en el desarrollo Front-End utilizando JavaScript, HTML y jQuery, mientras colaboraba en tareas de Back-End con VB.NET y el ecosistema .NET, principalmente mediante la corrección de errores y el mantenimiento de aplicaciones. A medida que adquirí experiencia, amplié mis conocimientos hacia el desarrollo Full Stack, trabajando con tecnologías como React, Node.js, JavaScript, jQuery, C#, VB.NET, ASP.NET, MVC, ASMX y REST APIs, junto con bases de datos SQL Server y PostgreSQL.<br>
        También contribuí a la modernización de las plataformas de la empresa mediante la introducción de React en herramientas existentes, la refactorización de funcionalidades de uso frecuente, la mejora de la experiencia de usuario y la implementación de nuevas funcionalidades. Posteriormente, como líder del equipo de nuevos proyectos, combiné mis responsabilidades de desarrollo y mantenimiento con la participación en reuniones con clientes, colaborando en la identificación de necesidades de negocio, la definición de requerimientos y la evaluación de sus implicaciones técnicas.<br>
        Trabajar en una empresa proveedora de servicios de geolocalización también me permitió adquirir experiencia integrando Google Maps API y OpenStreetMap API en productos basados en geolocalización. Además del desarrollo de aplicaciones, fui responsable del mantenimiento de dos bases de datos fundamentales utilizando SQL Server y PostgreSQL, encargándome tanto de tareas relacionadas con el desarrollo como de la infraestructura, incluyendo copias de seguridad, restauraciones, gestión de cursores, optimización de índices y mantenimiento general de las bases de datos.`,
    },
  },
  educationHistory: {
    degrees : [
      {
        ...EducationDefaultValue,
        title: 'Ingeniería de Software - Título Universitario',
        school: 'Fundación Universitaria Uninpahu',
        description: 'A través de este programa, adquirí las habilidades para diseñar, desarrollar y mantener sistemas de información mediante el uso de herramientas de hardware y software, con el fin de responder a las necesidades estratégicas de organizaciones de los sectores público, privado y mixto. También adquirí los conocimientos y la experiencia necesarios para proponer soluciones tecnológicas innovadoras en áreas como Cloud Computing, Big Data, Inteligencia Artificial, Ciberseguridad y Analítica de Datos.',
        location: 'Colombia - Bogotá',
        periodTime: '2017 - 2019',
      },
      {
        ...EducationDefaultValue,
        title: 'Análisis y Desarrollo de Sistemas de Información - Tecnólogo',
        school: 'SENA',
        description: 'Adquirí la capacidad de analizar procesos organizacionales, identificar necesidades y problemas, y desarrollar soluciones tecnológicas, como aplicaciones de software, bases de datos y flujos de trabajo, para resolverlos de manera efectiva.',
        location: 'Colombia - Bogotá',
        periodTime: '2015 - 2016',
      }
    ],
    courses : [
      {
        title: 'Estudios de japonés',
        school: 'ICA International Conversation Academy',
        description: 'Desarrollando mis habilidades en el idioma japonés mediante clases estructuradas, comunicación práctica e interacción en un entorno de aprendizaje multicultural.',
        location: 'Tokio, Japón',
        periodTime: 'Actualmente',
        ended: false
      },
      {
        ...EducationDefaultValue,
        title: 'Unity 5 Básico - Curso',
        school: 'Udemy',
        description: 'Adquirí conocimientos fundamentales sobre el desarrollo de videojuegos 2D con Unity, incluyendo la gestión de recursos, programación en C#, clases, sprites, prefabs, animaciones y lógica de juego. Desarrollé una comprensión de cómo estos componentes se integran para crear experiencias interactivas en 2D.',
        location: 'Remoto',
        periodTime: '2020'
      },
      {
        ...EducationDefaultValue,
        title: 'Desarrollador Full Stack - Curso',
        school: 'Institución Universitaria Uninpahu (ColCiencias)',
        description: 'Adquirí experiencia práctica en el desarrollo de aplicaciones web Full Stack utilizando Ruby on Rails, aprendiendo a construir y administrar aplicaciones mediante la integración de componentes frontend y backend, la gestión de bases de datos y la implementación de funcionalidades web esenciales.',
        location: 'Remoto',
        periodTime: '2019',
      },
    ]
  },
  languages:[
      {
        language: 'Español',
        level: 'Nativo'
      },
      {
        language: 'Inglés',
        level: 'Intermedio-Alto B2'
      },
      {
        language: 'Japonés',
        level: 'Intermedio-Alto N2'
      },
  ],
  introScrollLabel: 'Desplázate para explorar',
  footerLabel: 'Todos los derechos reservados.',
},

jp: {
  helloLabel: 'こんにちは、私は',
  roleLabel: 'ソフトウェアエンジニア',
  introLabel:
    `使いやすいインターフェースと保守性の高いコードを備えた、信頼性の高いソフトウェアソリューションを開発しています。複雑な課題を、シンプルで効果的な形に変えることを大切にしています。ソフトウェアエンジニアとして約8年の開発経験があり、主にフルスタック開発者として、さまざまな業界のプロジェクトに携わってきました。また、主にAgile/Scrumの開発環境で業務を経験しており、異なる専門分野のメンバーで構成されるチームとの協業や、スプリントプランニング、デイリースクラム、スプリントレビュー、スプリントレトロスペクティブなど、Scrumの各種イベントにも積極的に参加してきました。
    これまでのキャリアを通じて、技術的な専門知識、問題解決能力、主体的に行動する姿勢を活かし、質の高いソフトウェアソリューションの開発に取り組んできました。チームワーク、継続的な学習、そして専門性の向上を大切にしており、自身のスキルの幅を広げるため、新しい技術、ツール、AI、プログラミング言語について常に学び続けています。`,
  language: '言語',
  introTitleLabel: '自己紹介',
  experienceLabel: '職務経歴',
  experienceDetailLabel : '詳細な職務経歴',
  educationLabel: '学位とコース',
  degreesLabel : '学位',
  coursesLabel : 'コース',
  LanguagesLabel : '言語',
  scrollIntroLabel: '自己紹介に行く',
  scrollExperiencesLabel: '職務経歴に行く',
  scrollEducationLabel: '学歴に行く',
  scrollLanguagesLabel: '言語に行く',
  scrollStackHistoryLabel: '技術スタックに行く',
  careerLabel: '職務経歴',
  viewMoreDetailLabel: '詳細を見る',
  educationTitleLabel: '学歴',
  recentLabel: '直近の職務',
  previousLabel: '過去の職務',
  responsibilitiesLabel: '担当業務',
  highlightsLabel: '主な実績',
  descriptionLabel: '説明',
  stacksLabel: '使用技術',
  externalLinksTitleLabel: 'オンラインでつながる',
  externalLinksDescriptionLabel: '各種オンラインプロフィールからお気軽にご連絡ください。',
  languageTitleLabel: '言語',
  latestStacksLabel: '最新の技術スタック',
  advancedStacksLabel: '高度',
  middleStacksLabel: '中級',
  basicStacksLabel: '初級',
  stackHistoryLabel: '技術スタック',
  currentlyStacksLabel: '現在学習・習得中',
  monthsLabel: '月間',
  yearsLabel: '年間',
  experiences: {
    globant: {
      highlights: [
        '高可用性が求められるデビットカード、クレジットカード、決済システムの開発に携わり、これらの取引を処理する銀行窓口担当者や銀行スタッフが直接使用するソフトウェアの改修・改善を行いました。',
        '既存システムのモダナイゼーションおよび移行プロジェクトに参画。',
        '.NETとSQL Serverを使用したバックエンドサービスの開発および保守を担当。',
      ],
      role: 'シニア .NET デベロッパー',
      location: 'コロンビア · ボゴタ · リモート',
      periodTime: '2025年1月 – 2025年9月',
      period: '約10か月',
      information: `グローバルに展開する多国籍・多文化の開発チームの一員として、決済、デビット、クレジット、その他の金融取引を処理する高可用性の金融ソフトウェアの開発に従事しました。チーム内の主なコミュニケーション言語は英語でした。
        Azure Cloudおよびオンプレミス環境において、.NETとSQL Serverを使用した高品質なソフトウェアソリューションの設計・開発を担当しました。<br>
        新機能の実装に加え、プラットフォームの拡張性を高めるための新バージョンの開発にも参画しました。既存システムのモダナイゼーションおよび移行プロジェクトの一環として、レガシーコンポーネントを.NET CoreベースのAPIへ移行し、ソフトウェア設計パターンを適用することで、保守性、拡張性、コード品質の向上に取り組みました。`,
    },

    figroup: {
      highlights: [
        '税制優遇制度に関するグローバル向けWebサイトの新機能の開発・管理を担当しました。また、5か国語に対応し、各国の要件や規制に合わせた個別の設定を実装しました。',
        'Entity FrameworkのCode Firstアプローチを導入し、データベーステーブルに対応するマッピングクラスの手動管理を削減。',
        '.NET、React、SQL Serverを使用したフロントエンドおよびバックエンドの開発・保守に従事。',
      ],
      role: 'シニア .NET / React デベロッパー',
      location: 'コロンビア · ボゴタ · リモート',
      periodTime: '2023年10月 – 2024年9月',
      period: '約1年2か月',
      information: `複数の国で利用される税制優遇制度管理プラットフォームの開発に、グローバルな多文化チームの一員として参加し、新機能の設計、開発、リリースに携わりました。
        .NET Core、Node.js、React、TypeScript、SQL Serverを使用し、ソフトウェア開発のベストプラクティスおよびアジャイル開発手法に従って、高品質なソリューションを開発しました。
        複数の国のユーザーが利用するプラットフォームであったため、多言語対応機能や各国の地域要件に応じた機能・設定の実装にも貢献しました。<br>
        Azure CloudおよびAzure DevOpsを活用し、ソースコード管理、CI/CDパイプライン、WebJobs、ストレージソリューションなどの開発環境を利用しました。
        また、Entity FrameworkのCode Firstアプローチを採用し、C#のコードからデータベーススキーマの管理やマイグレーションの生成を行いました。これにより、エンティティのマッピングを手動で管理する必要性を減らし、データベース変更の管理効率を改善しました。
        さらに、ソフトウェア設計パターンを適用し、保守性、拡張性、コード品質の向上に取り組みました。`,
    },

    accenture: {
      highlights: [
        '主にフロントエンド開発を担当し、Figmaで提供されたUXチームのデザインやモックアップの実装・調整に従事。',
        'People Leadとしても活動し、ジュニア開発者への技術的・キャリア面でのサポートやメンタリングを担当。',
        'React、Next.js、TypeScriptを使用したフロントエンドアプリケーションを開発。',
        'EコマースWebサイトおよびモバイルアプリケーションのモダナイゼーションに参画。',
      ],
      role: 'アプリケーション開発 シニアアナリスト',
      location: 'コロンビア · ボゴタ · リモート',
      periodTime: '2021年2月 – 2023年10月',
      period: '約2年8か月',
      information: `Accentureでは、Scrum開発手法を採用したSoftware as a Service（SaaS）モデルのプロジェクトにおいて、3つの異なるクライアントプロジェクトに携わりました。<br><br>
        <b>第1プロジェクト</b>：通信事業者向けEコマースプラットフォーム
        通信事業者向けEコマースプラットフォームの新機能開発、機能改善、バグ修正を担当する開発チームに参加しました。プロジェクト計画、ソフトウェア開発、本番環境での初期運用に携わり、開発からデプロイまでの円滑な移行に貢献しました。
        主な技術スタックは、.NET（MVC、WCF、Web API、.NET Core）、PL/SQL、MongoDB、Microsoft Azureでした。Azureはアプリケーションのデプロイ、WebJobs、データベース関連のサービスに使用しました。<br><br>
        <b>第2プロジェクト</b>：エネルギー消費量および金融アルゴリズム
        .NET Framework 4.5+（MVC、WCF、Web API）で構築されたエネルギー消費サービスの金融アルゴリズムについて、保守および機能改善を行う短期プロジェクトに参加しました。Jiraを使用したプロジェクト管理のもと、計画、開発、本番環境での初期運用に携わりました。
        並行してAccentureのPeople Leadとして、ジュニアメンバーのキャリア形成や業務上の課題をサポートしました。開発者へのメンタリングや技術知識の共有を通じて、Technical Coachとしても活動しました。<br><br>
        <b>第3プロジェクト</b>：通信事業者向けEコマースプラットフォームのモダナイゼーションおよびモバイル開発 <br>
        第1プロジェクトで紹介した通信事業者向けEコマースプラットフォームのリファクタリングとモダナイゼーションに携わり、主にNext.js、React.js、Redux、TypeScriptを使用したフロントエンド開発を担当しました。
        クライアントからFigmaを通じて提供されたUX/UIデザインを実装し、既存機能の改善とともに、プラットフォームの保守性およびユーザーエクスペリエンスの向上に貢献しました。
        また、React Nativeを使用したモバイル版Eコマースプラットフォームの開発にも参加し、モバイルユーザーへのサービス拡張を支援しました。
        SaaSの提供モデルおよびScrum開発手法に従い、複数の専門分野からなるチームと緊密に連携しながら開発を進めました。People Leadとしての役割も継続し、メンバーのキャリア形成と成長をサポートしました。`,
    },

    componenteserviex: {
      highlights: [
        '暗号化、コードの難読化、多要素認証（MFA）、OWASPに準拠したセキュリティ対策を導入し、金融取引と機密データの保護を強化。',
        '社内初のRESTful APIを実装し、既存のWCFサービスのモダナイゼーションを推進。バックエンドと複数の銀行アプリケーション間の新しい通信方式を確立するとともに、他の開発者への技術指導と導入支援を担当。',
      ],
      role: 'ソフトウェアエンジニア T2（ミドルレベル）',
      location: 'コロンビア · ボゴタ',
      periodTime: '2019年7月 – 2020年11月',
      period: '約1年3か月',
      information: `会社の主要クライアントが利用する銀行Webサイトの開発および保守を担当しました。C#、VB.NET、ASP.NET、MVC、WCF、Web APIなどの.NET技術に加え、JavaScriptおよびSQL Serverを使用しました。
        システムアーキテクチャの詳細な分析を行い、製品の改善機会を特定するとともに、新規プロジェクトの技術的な実現可能性を評価しました。
        銀行システムの機密性と重要性を考慮し、金融取引および機密データの保護を強化するためのセキュリティ対策を実装しました。<br>
        具体的には、暗号化、コードの難読化、多要素認証（MFA）、OWASPのガイドラインに準拠したセキュリティ対策を導入し、セキュリティリスクの軽減とプラットフォーム全体のセキュリティ強化に貢献しました。`,
    },

    azsmart: {
      highlights: [
        '他の開発者と協力し、経路最適化アルゴリズムを活用したVRP（Vehicle Routing Problem）というWebツールを設計・開発。Google Mapsを使用したマーカー、ルート、ジオフェンスなどの地理情報の可視化機能も実装。',
        'Reactなどの新しい技術を社内に導入し、既存プラットフォームの主要ツールのリファクタリングや新機能の開発を推進。',
        'Google Maps APIやOpenStreetMap APIなどの位置情報関連技術を習得し、これらを活用した製品の開発・サポートに従事。',
        '主な実績の一つとして、AVLレポート機能のモダナイゼーションがあります。従来の基本的なデータテーブルをインタラクティブな地図に置き換えることで、ユーザーエクスペリエンスを改善し、ユーザーからの問い合わせを約70%削減しました。',
      ],
      role: 'セミシニアデベロッパー',
      location: 'コロンビア · ボゴタ',
      periodTime: '2016年9月 – 2019年6月',
      period: '約2年9か月',
      information: `ソフトウェアエンジニアとしてのキャリア初期に、少人数の開発チームを持つ企業に入社し、Trainee Developer、Junior Developer、Semi-Senior Developerの3つのポジションを経験しました。このキャリアを通じて、技術スキルを段階的に向上させ、より大きな責任を担うようになり、ソフトウェア開発、データベース管理、インフラ保守、技術的な問題の解決、継続的な製品サポートなど、ソフトウェア開発ライフサイクル全体にわたる経験を積みました。<br>
        入社当初は、JavaScript、HTML、jQueryを使用したフロントエンド開発を中心に担当し、VB.NETや.NET環境でのバックエンド開発もサポートしていました。主に不具合の修正や既存アプリケーションの保守を行っていました。その後、経験を積むにつれてFull Stack開発へと担当領域を広げ、React、Node.js、JavaScript、jQuery、C#、VB.NET、ASP.NET、MVC、ASMX、REST APIなどの技術に加え、SQL ServerやPostgreSQLのデータベースを使用した開発に携わりました。<br>
        また、既存のツールへのReactの導入や、頻繁に使用される機能のリファクタリングを通じて、社内プラットフォームの近代化にも貢献しました。これにより、ユーザビリティの向上や新機能の実装を推進しました。その後、新規プロジェクトチームのリーダーとして、開発や保守業務に加え、顧客とのミーティングにも参加し、ビジネスニーズの把握、要件の明確化、技術的な影響の評価などを担当しました。<br>
        位置情報サービスを提供する企業で働いた経験から、Google Maps APIやOpenStreetMap APIを活用した位置情報ベースの製品開発にも携わりました。アプリケーション開発に加えて、SQL ServerとPostgreSQLを使用した2つの重要なデータベースの保守・管理も担当しました。開発面だけでなくインフラ面の業務にも携わり、データベースのバックアップやリストア、カーソル管理、インデックスの最適化、その他のデータベース保守業務を行いました。`,
    },
  },
  educationHistory: {
    degrees : [
      {
        ...EducationDefaultValue,
        title: 'ソフトウェア工学 - 学士号',
        school: 'Fundación Universitaria Uninpahu',
        description: '本課程を通じて、ハードウェアおよびソフトウェアの技術を活用し、公共部門、民間部門および官民共同部門の組織が抱える戦略的なニーズに対応するための情報システムの設計、開発、保守に関するスキルを習得しました。また、クラウドコンピューティング、ビッグデータ、人工知能、サイバーセキュリティ、データ分析などの分野において、革新的な技術ソリューションを提案するための知識と専門性も身につけました。',
        location: 'コロンビア - ボゴタ',
        periodTime: '2017 - 2019',
      },
      {
        ...EducationDefaultValue,
        title: '情報システム分析・開発 - テクノロジスト課程',
        school: 'SENA',
        description: '組織の業務プロセスを分析し、ニーズや課題を特定したうえで、ソフトウェアアプリケーション、データベース、ワークフローなどの技術的なソリューションを開発し、効果的に解決する能力を身につけました。',
        location: 'コロンビア - ボゴタ',
        periodTime: '2015 - 2016'
      }
    ],
    courses : [
      {
        title: '日本語学習',
        school: 'ICA国際会話学院',
        description: '体系的な授業や実践的なコミュニケーション、多文化環境での交流を通じて、日本語能力の向上に取り組んでいます。',
        location: '東京都、日本',
        periodTime: '現在',
        ended: false,
      },
      {
        ...EducationDefaultValue,
        title: 'Unity 5 基礎 - コース',
        school: 'Udemy',
        description: 'Unityを使用した2Dゲーム開発の基礎知識を習得しました。アセット管理、C#によるプログラミング、クラス、スプライト、プレハブ、アニメーション、ゲームロジックについて学びました。また、これらの要素を組み合わせて、インタラクティブな2D体験を制作する仕組みについて理解を深めました。',
        location: 'オンライン',
        periodTime: '2020'
      },
      {
        ...EducationDefaultValue,
        title: 'フルスタック開発者 - コース',
        school: 'Institución Universitaria Uninpahu (ColCiencias)',
        description: 'Ruby on Railsを使用したフルスタックWebアプリケーション開発の実践的な経験を積みました。フロントエンドとバックエンドの統合、データベース管理、Webアプリケーションの基本機能の実装など、アプリケーションの構築と管理について学びました。',
        location: 'オンライン',
        periodTime: '2019'
      },
    ]
  },
  languages:[
    {
      language: '日本語',
      level: '中上級（JLPT N2）'
    },
    {
      language: '英語',
      level: '上級手前'
    },
    {
      language: 'スペイン語',
      level: '母語'
      },
  ],
  introScrollLabel: 'スクロールして詳細を見る',
  footerLabel: '無断転載・複製を禁じます.',
},

}