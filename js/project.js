(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('id');
  var project = projectsData[slug];

  if (!project) {
    document.getElementById('projectContent').style.display = 'none';
    document.getElementById('projectNotFound').style.display = 'block';
    return;
  }

  var content = document.getElementById('projectContent');
  var gallery = document.getElementById('projectGallery');
  if (project.images && project.images.length > 0) {
    if (project.images.length === 1 && slug !== 'robotic-automation-cell') {
      gallery.classList.add('project-gallery--single');
    }
    project.images.forEach(function (src) {
      var item = document.createElement('div');
      item.className = 'gallery-item';
      var img = document.createElement('img');
      img.src = src;
      img.alt = project.title;
      img.loading = 'lazy';
      item.appendChild(img);
      gallery.appendChild(item);
    });
  }

  document.getElementById('detailIcon').innerHTML = project.icon;
  document.getElementById('detailTitle').textContent = project.title;

  var badge = document.getElementById('detailBadge');
  badge.textContent = project.badge;
  badge.className = 'project-badge ' + project.badgeClass;

  document.getElementById('detailSummary').textContent = project.summary;

  var detailList = document.getElementById('detailList');
  project.details.forEach(function (text) {
    var li = document.createElement('li');
    li.textContent = text;
    detailList.appendChild(li);
  });

  var specTable = document.getElementById('specTable');
  project.specs.forEach(function (spec) {
    var tr = document.createElement('tr');
    var td1 = document.createElement('td');
    td1.textContent = spec.label;
    var td2 = document.createElement('td');
    td2.textContent = spec.value;
    tr.appendChild(td1);
    tr.appendChild(td2);
    specTable.appendChild(tr);
  });

  var grid = document.getElementById('contributionsGrid');
  project.contributions.forEach(function (item) {
    var span = document.createElement('span');
    span.className = 'contribution-tag';
    span.textContent = item;
    grid.appendChild(span);
  });

  var nav = document.getElementById('projectNav');
  if (project.prev) {
    var prevLink = document.createElement('a');
    prevLink.className = 'project-nav-prev';
    prevLink.href = 'project.html?id=' + project.prev;
    prevLink.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> ' + projectsData[project.prev].title;
    nav.appendChild(prevLink);
  }
  if (project.next) {
    var nextLink = document.createElement('a');
    nextLink.className = 'project-nav-next';
    nextLink.href = 'project.html?id=' + project.next;
    nextLink.innerHTML = projectsData[project.next].title + ' <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    nav.appendChild(nextLink);
  }

  if (slug !== 'robotic-automation-cell') {
    var detailGrid = document.getElementById('detailGrid');
    var detailListSection = document.getElementById('detailListSection');
    var specSection = document.getElementById('specSection');
    content.classList.add('layout-rearranged');
    detailGrid.parentNode.insertBefore(detailListSection, detailGrid);
    specSection.parentNode.insertBefore(gallery, specSection.nextSibling);
  }

  document.title = project.title + ' — Sureshkumar P';

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
  }
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
})();
