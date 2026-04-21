<template>
  <div>
    <LazyHomeTitle />

    <article class="flex justify-center items-center">
      <h1 class="hidden absolute">
        Возможности сервиса
      </h1>
      <section class="w-full mt-60 mb-50 flex gap-5 flex-wrap justify-around">
        <LazyHomeProperty
          src-img="home/integration.svg"
          title="Интеграция"
          description="Возможность быстро настраивать и изменять рабочие процессы практически
          для любых задач."
        />

        <LazyHomeProperty
          src-img="home/cooperation.svg"
          title="Сотрудничество"
          description="Управляйте сессиями, организуйте задачи и создавайте командный дух —
          все в одном месте."
        />

        <LazyHomeProperty
          src-img="home/prosperity.svg"
          title="Преуспевание"
          description="Возможности сессий позволят экономить десятки минут времени на учет
          учащихся, которые можно потратить на учебный процесс."
        />
      </section>
    </article>

    <article>
      <h1 class="hidden absolute">
        Работа сервиса
      </h1>
      <section
        class="w-full mb-50 flex flex-col gap-60 flex-wrap justify-around"
      >
        <LazySharedCard
          label="Универсально"
          src-img=""
          title="Создайте желаемый рабочий процесс"
          description="Управляйте своими досками с помощью Drag-n-Drop, создавайте дополнительные доски и задачи."
          :is-reverse="true"
        >
          <img
            src="/home/example-app-1.svg"
            height="1000"
            width="1000"
            quality="50"
            loading="lazy"
          >
        </LazySharedCard>

        <LazySharedCard
          label="Оптимизированно"
          title="Все, что вам нужно, в одном месте"
          description="Вы можете указать дополнительную информацию в описании задачи и назначить пользователей."
          :is-reverse="false"
        >
          <img
            src="/home/example-app-2.svg"
            height="1000"
            width="1000"
            quality="50"
            loading="lazy"
          >
        </LazySharedCard>

        <LazySharedCard
          label="Безлимитно"
          title="Никаких ограничений для всех пользователей."
          description="Неограниченное количество задач и сессий."
          :is-reverse="true"
        >
          <img
            src="/home/example-app-3.svg"
            height="1000"
            width="1000"
            quality="50"
            loading="lazy"
          >
        </LazySharedCard>
      </section>
    </article>
  </div>
</template>
