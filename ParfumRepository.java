package com.alaa.repos;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import com.alaa.entities.Genre;
import com.alaa.entities.Parfum;   
import java.util.List;
@RepositoryRestResource(path = "rest")
public interface ParfumRepository extends JpaRepository<Parfum, Long> {
   public  List<Parfum> findByNomParfum(String nom);
   public List<Parfum> findByNomParfumContains(String nom);
   //@Query("SELECT p FROM Parfum p WHERE p.nomParfum = ?1 AND p.prixParfum = ?2")
    //public List<Parfum> findByNomPrix (String nom, Double prix);
  @Query("SELECT p FROM Parfum p WHERE p.nomParfum = :nom AND p.prixParfum = :prix")
  public List<Parfum> findByNomPrix (@Param("nom") String nom, @Param("prix") Double prix);
  @Query("SELECT p FROM Parfum p WHERE p.genre = ?1")
    List<Parfum> findByGenre(Genre genre);
    public List<Parfum> findByGenreIdGenre(Long id);    
    
   public List<Parfum> findByOrderByNomParfumAsc();
    @Query("SELECT p FROM Parfum p ORDER BY p.nomParfum ASC, p.prixParfum ASC")
    List<Parfum> trierParfumsNomsPrix();

}
